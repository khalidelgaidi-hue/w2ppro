const express = require('express');
const { getPrices } = require('../controllers/electricity.controller');

const router = express.Router();

// Root-endpoint för att visa hur API:t ska användas
router.get('/', (req, res) => {
  res.json({
    message: "Use /electricity/prices/:area (SE1–SE4, DK1, DK2)"
  });
});

// Endpoint för att hämta elpriser
router.get('/prices/:area', getPrices);

module.exports = router;
