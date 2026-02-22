const express = require('express');
const controller = require('./orders.controller');

const router = express.Router();

// GET all orders
router.get('/', (req, res) => controller.getAll(req, res));

// GET one order
router.get('/:id', (req, res) => controller.getOne(req, res));

// CREATE order
router.post('/', (req, res) => controller.create(req, res));

// UPDATE order
router.patch('/:id', (req, res) => controller.update(req, res));

// DELETE order (soft delete)
router.delete('/:id', (req, res) => controller.remove(req, res));

module.exports = router;
