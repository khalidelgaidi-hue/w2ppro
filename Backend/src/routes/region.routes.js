const express = require('express');
const router = express.Router();
const { getRegionFromCoordinates } = require('../services/region.service');

// POST /location/region
router.post('/region', (req, res) => {
  const { lat, lon } = req.body;

  // Kontrollera att lat/lon finns
  if (lat == null || lon == null) {
    return res.status(400).json({
      error: "lat och lon måste skickas med i body"
    });
  }

  // Hämta elområde
  const region = getRegionFromCoordinates(lat, lon);

  return res.json({ region });
});

module.exports = router;
