const dayjs = require('dayjs');
const {
  fetchFromSweden,
  fetchFromDenmark,
  summarize
} = require('../services/electricity.service');

async function getPrices(req, res) {
  try {
    const area = req.params.area?.toUpperCase();

    const validAreas = ["SE1", "SE2", "SE3", "SE4", "DK1", "DK2"];
    if (!validAreas.includes(area)) {
      return res.status(400).json({ error: "Invalid area" });
    }

    // Datumformat: YYYY/MM-DD
    const today = dayjs().format("YYYY/MM-DD");
    const tomorrow = dayjs().add(1, "day").format("YYYY/MM-DD");

    let todayData, tomorrowData;

    if (area.startsWith("SE")) {
      todayData = await fetchFromSweden(today, area);
      tomorrowData = await fetchFromSweden(tomorrow, area);
    } else {
      todayData = await fetchFromDenmark(today, area);
      tomorrowData = await fetchFromDenmark(tomorrow, area);
    }

    // Slå ihop today + tomorrow
    const combined = [
      ...(todayData || []),
      ...(tomorrowData || [])
    ];

    // Transformera till frontend-format
    const formatted = combined.map(item => {
      const date = new Date(item.time_start);
      const time = date.toLocaleTimeString("sv-SE", {
        hour: "2-digit",
        minute: "2-digit"
      });

      return {
        time,
        price: Math.round(item.SEK_per_kWh * 100) // öre/kWh
      };
    });

    return res.json(formatted);

  } catch (err) {
    console.error("Electricity price error:", err);
    return res.status(500).json({ error: "Failed to fetch electricity prices" });
  }
}

module.exports = { getPrices };
