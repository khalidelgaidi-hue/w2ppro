const axios = require("axios");
const dayjs = require("dayjs");

const BASE_SWE = "https://www.elprisetjustnu.se/api/v1/prices";
const BASE_DK = "https://api.energidataservice.dk/dataset/Elspotprices";

// -----------------------------
// Hämta från Sverige (SE1–SE4)
// -----------------------------
async function fetchFromSweden(area) {
  const today = dayjs().format("YYYY/MM-DD"); // Ex: 2025/02-25
  const url = `${BASE_SWE}/${today}_${area}.json`;

  try {
    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.error("❌ Sverige API-fel:", err.message);
    return null;
  }
}

// -----------------------------
// Hämta från Danmark (DK1, DK2)
// -----------------------------
async function fetchFromDenmark(area) {
  const today = dayjs().format("YYYY-MM-DD");

  const filter = encodeURIComponent(
    JSON.stringify({ PriceArea: area, HourDK: today })
  );

  const url = `${BASE_DK}?filter=${filter}&limit=500`;

  try {
    const res = await axios.get(url);
    if (!res.data?.records?.length) return null;

    return res.data.records.map((r) => ({
      SEK_per_kWh: r.SpotPriceDKK / 1000,
      EUR_per_kWh: r.SpotPriceEUR / 1000,
      time_start: r.HourDK,
      time_end: dayjs(r.HourDK).add(1, "hour").toISOString(),
    }));
  } catch (err) {
    console.error("❌ Danmark API-fel:", err.message);
    return null;
  }
}

// -----------------------------
// Controller: getPrices
// -----------------------------
async function getPrices(req, res) {
  const area = req.params.area;

  if (!area) {
    return res.status(400).json({ error: "Area saknas" });
  }

  let prices = null;

  if (area.startsWith("SE")) {
    prices = await fetchFromSweden(area);
  } else if (area.startsWith("DK")) {
    prices = await fetchFromDenmark(area);
  } else {
    return res.status(400).json({ error: "Ogiltigt område" });
  }

  if (!prices) {
    return res.status(500).json({ error: "Kunde inte hämta elpriser" });
  }

  res.json({
    area,
    date: dayjs().format("YYYY-MM-DD"),
    prices,
  });
}

module.exports = { getPrices };
