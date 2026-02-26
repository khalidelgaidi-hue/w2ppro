const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

// ⭐ KORRIGERAD SÖKVÄG
const smhiRoutes = require("./src/routes/smhi.routes");

const app = express();

// Routers
const appliancesRouter = require("./src/app/appliances/appliances.routes");
app.use("/api", smhiRoutes);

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
   APPARATER (ROUTER)
---------------------------------------------------- */

app.use("/api/appliances", appliancesRouter);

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
    const active = []; // Flyttas till appliances-modulen senare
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
   ELPRISER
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

  let prices = await fetchPrices(todayUrl);
  if (prices) {
    cachedPrices = { timestamp: Date.now(), area, prices };
    return res.json({ status: "ok", source: "today", prices });
  }

  prices = await fetchPrices(yesterdayUrl);
  if (prices) {
    cachedPrices = { timestamp: Date.now(), area, prices };
    return res.json({ status: "ok", source: "yesterday", prices });
  }

  if (cachedPrices.prices.length > 0 && cachedPrices.area === area) {
    return res.json({
      status: "ok",
      source: "cache",
      prices: cachedPrices.prices,
    });
  }

  return res.json({
    status: "error",
    prices: [],
  });
});

/* ----------------------------------------------------
   STARTA SERVERN
---------------------------------------------------- */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Backend körs på http://localhost:${PORT}`);
});
