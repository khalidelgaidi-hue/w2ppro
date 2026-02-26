const express = require("express");
const { getSmhiForecast } = require("../controllers/smhi.controller");

const router = express.Router();

// Endpoint för SMHI-prognos
router.get("/smhi-forecast", getSmhiForecast);

module.exports = router;
