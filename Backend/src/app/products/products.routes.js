const express = require('express');
const controller = require('./products.controller');

const router = express.Router();

// GET all products
router.get('/', (req, res) => controller.getAll(req, res));

// GET one product
router.get('/:id', (req, res) => controller.getOne(req, res));

// CREATE product
router.post('/', (req, res) => controller.create(req, res));

// UPDATE product
router.put('/:id', (req, res) => controller.update(req, res));
router.patch('/:id', (req, res) => controller.update(req, res));

// DELETE product (soft delete)
router.delete('/:id', (req, res) => controller.remove(req, res));

module.exports = router;
