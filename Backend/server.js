const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

/* ----------------------------------------------------
   PRODUKTIONSINSTÄLLNINGAR
---------------------------------------------------- */

let productionSettings = {
  solar_km: 2.4,
  rotor_diameter_m: 120,
  ice_risk: "Låg",
};

app.get("/api/production/settings", (req, res) => {
  res.json(productionSettings);
});

app.post("/api/production/settings", (req, res) => {
  const { solar_km, rotor_diameter_m } = req.body;

  productionSettings.solar_km = solar_km;
  productionSettings.rotor_diameter_m = rotor_diameter_m;

  res.json({ success: true, settings: productionSettings });
});

/* ----------------------------------------------------
   APPARATER
---------------------------------------------------- */

let appliances = [
  { id: 1, name: "Diskmaskin", watt: 1800, active: true, alwaysOn: false },
  { id: 2, name: "Tvättmaskin", watt: 2000, active: true, alwaysOn: false },
  { id: 3, name: "Torktumlare", watt: 2500, active: false, alwaysOn: false },
  { id: 4, name: "Ugn", watt: 2500, active: false, alwaysOn: false },
  { id: 5, name: "Mikrovågsugn", watt: 1200, active: false, alwaysOn: false },
  { id: 6, name: "Kaffemaskin", watt: 900, active: true, alwaysOn: false },
  { id: 7, name: "Laptop/Dator", watt: 150, active: true, alwaysOn: false },
  { id: 8, name: "TV", watt: 120, active: true, alwaysOn: false },
  { id: 9, name: "Kyl & Frys", watt: 150, active: true, alwaysOn: true },
  { id: 10, name: "Router", watt: 10, active: true, alwaysOn: true },
  { id: 11, name: "Värmepump", watt: 1200, active: true, alwaysOn: true },
];

app.get("/api/appliances", (req, res) => {
  res.json(appliances);
});

app.post("/api/appliances", (req, res) => {
  appliances = req.body;
  res.json({ status: "saved" });
});

/* ----------------------------------------------------
   KONSUMTION – DAGENS (DUMMY)
---------------------------------------------------- */

app.get("/api/consumption/today", (req, res) => {
  const hours = Array.from({ length: 24 }, (_, i) => ({
    time: `${String(i).padStart(2, "0")}:00`,
    kwh: Math.random() * 0.8 + 0.2,
  }));

  res.json(hours);
});

/* ----------------------------------------------------
   JUST NU – TOTAL EFFEKT (kW)
---------------------------------------------------- */

app.get("/api/consumption/now", (req, res) => {
  try {
    const active = appliances.filter((a) => a.active);
    const alwaysOn = active.filter((a) => a.alwaysOn);
    const variable = active.filter((a) => !a.alwaysOn);

    const baseWatt = alwaysOn.reduce((sum, a) => sum + a.watt, 0);
    const variableWatt = variable.reduce((sum, a) => sum + a.watt, 0);
    const totalWatt = baseWatt + variableWatt;

    return res.json({
      status: "ok",
      base: baseWatt / 1000,
      variable: variableWatt / 1000,
      total: totalWatt / 1000,
    });
  } catch (err) {
    console.error("Just nu-fel:", err);
    return res.json({ status: "error" });
  }
});

/* ----------------------------------------------------
   SMHI PROXY
---------------------------------------------------- */

app.get("/api/smhi", async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: "lat och lon krävs" });
  }

  const url = `https://opendata-download-metfcst.smhi.se/api/category/pmp3g/version/2/geotype/point/lon/${lon}/lat/${lat}/data.json`;

  try {
    const response = await axios.get(url, { validateStatus: () => true });

    if (!response.data || !response.data.timeSeries) {
      console.warn("SMHI returnerade ogiltigt svar");
      return res.json({ timeSeries: [] });
    }

    res.json(response.data);
  } catch (err) {
    console.error("SMHI-fel:", err.message);
    res.json({ timeSeries: [] });
  }
});

/* ----------------------------------------------------
   SMHI-FORECAST (FAST POSITION)
---------------------------------------------------- */

app.get("/api/smhi-forecast", async (req, res) => {
  try {
    const url =
      "https://opendata-download-metfcst.smhi.se/api/category/pmp3g/version/2/geotype/point/lon/18.06/lat/59.33/data.json";

    const response = await axios.get(url, { validateStatus: () => true });

    if (!response.data || !response.data.timeSeries) {
      console.warn("SMHI returnerade ogiltigt svar");
      return res.json({ timeSeries: [] });
    }

    res.json(response.data);
  } catch (err) {
    console.error("SMHI-fel:", err.message);
    res.json({ timeSeries: [] });
  }
});

/* ----------------------------------------------------
   ELPRISER – DATUMBASERAD FALLBACK (IDAG → IGÅR → CACHE)
---------------------------------------------------- */

let cachedPrices = {
  timestamp: null,
  area: null,
  prices: [],
};

async function fetchPrices(url) {
  try {
    const response = await axios.get(url, { validateStatus: () => true });

    if (response.status !== 200) return null;
    if (!Array.isArray(response.data) || response.data.length === 0) return null;

    return response.data;
  } catch (err) {
    console.error("Prisfel:", err.message);
    return null;
  }
}

function buildUrl(date, area) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `https://www.elprisetjustnu.se/api/v1/prices/${year}/${month}-${day}_${area}.json`;
}

app.get("/api/prices", async (req, res) => {
  const { area } = req.query;

  if (!area) {
    return res.status(400).json({ error: "area krävs" });
  }

  const today = new Date();
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const todayUrl = buildUrl(today, area);
  const yesterdayUrl = buildUrl(yesterday, area);

  // 1) Försök hämta dagens priser
  let prices = await fetchPrices(todayUrl);
  if (prices) {
    cachedPrices = { timestamp: Date.now(), area, prices };
    return res.json({ status: "ok", source: "today", prices });
  }

  // 2) Försök hämta gårdagens priser
  prices = await fetchPrices(yesterdayUrl);
  if (prices) {
    cachedPrices = { timestamp: Date.now(), area, prices };
    return res.json({ status: "ok", source: "yesterday", prices });
  }

  // 3) Fallback till cache
  if (cachedPrices.prices.length > 0 && cachedPrices.area === area) {
    return res.json({
      status: "ok",
      source: "cache",
      prices: cachedPrices.prices,
    });
  }

  // 4) Inget fungerar
  return res.json({
    status: "error",
    prices: [],
  });
});

/* ----------------------------------------------------
   SPA FALLBACK
---------------------------------------------------- */

app.use(express.static(path.join(__dirname, "dist")));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

/* ----------------------------------------------------
   STARTA SERVERN
---------------------------------------------------- */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Backend körs på http://localhost:${PORT}`);
});
