const axios = require('axios');
const dayjs = require('dayjs');

const BASE_SWE = "https://www.elprisetjustnu.se/api/v1/prices";
const BASE_DK = "https://api.energidataservice.dk/dataset/Elspotprices";

// -----------------------------
// SWEDEN (SE1–SE4)
// -----------------------------
async function fetchFromSweden(date, area) {
  // Correct Swedish format: YYYY/MM-DD
  const url = `${BASE_SWE}/${date}_${area}.json`;

  try {
    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    return null;
  }
}

// -----------------------------
// DENMARK (DK1, DK2)
// -----------------------------
async function fetchFromDenmark(date, area) {
  const filter = encodeURIComponent(
    JSON.stringify({ PriceArea: area, HourDK: date })
  );

  const url = `${BASE_DK}?filter=${filter}&limit=500`;

  try {
    const res = await axios.get(url);
    if (!res.data?.records?.length) return null;

    return res.data.records.map((r) => ({
      SEK_per_kWh: r.SpotPriceDKK / 1000,
      EUR_per_kWh: r.SpotPriceEUR / 1000,
      time_start: r.HourDK,
      time_end: dayjs(r.HourDK).add(15, "minute").toISOString(),
    }));
  } catch (err) {
    return null;
  }
}

// -----------------------------
// SUMMARY
// -----------------------------
function summarize(prices) {
  if (!prices || prices.length === 0) return null;

  const sorted = [...prices].sort((a, b) => a.SEK_per_kWh - b.SEK_per_kWh);

  const avg =
    prices.reduce((sum, p) => sum + p.SEK_per_kWh, 0) / prices.length;

  return {
    cheapest: sorted[0],
    most_expensive: sorted[sorted.length - 1],
    average: Number(avg.toFixed(4)),
  };
}

module.exports = {
  fetchFromSweden,
  fetchFromDenmark,
  summarize
};
