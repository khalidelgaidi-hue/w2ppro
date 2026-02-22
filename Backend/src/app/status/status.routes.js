const express = require('express');
const controller = require('./status.controller');

const router = express.Router();

// GET current status
router.get('/', (req, res) => controller.get(req, res));

// SET or update a status key/value
router.post('/', (req, res) => controller.set(req, res));

module.exports = router;
