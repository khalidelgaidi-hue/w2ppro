const axios = require("axios");

// SMHI 1-dygnsprognos (model=1, version=2)
// OBS: Du kan ändra lat/lon senare till din exakta position.
const SMHI_URL =
  "https://opendata-download-metfcst.smhi.se/api/category/pmp3g/version/2/geotype/point/lon/18.06/lat/59.33/data.json";

async function getSmhiForecast(req, res) {
  try {
    const response = await axios.get(SMHI_URL);

    if (!response.data || !response.data.timeSeries) {
      return res.status(500).json({ error: "SMHI-data saknas" });
    }

    // Skicka bara det frontend behöver
    res.json({
      timeSeries: response.data.timeSeries,
    });
  } catch (err) {
    console.error("❌ SMHI API-fel:", err.message);
    res.status(500).json({ error: "Kunde inte hämta SMHI-data" });
  }
}

module.exports = { getSmhiForecast };
