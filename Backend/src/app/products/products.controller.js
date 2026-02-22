const mongoose = require('mongoose');
const productService = require('./products.service');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function getAll(req, res) {
  try {
    const products = await productService.getAllProducts();
    res.json({ ok: true, data: products });
  } catch (err) {
    handleError(res, err);
  }
}

async function getOne(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const product = await productService.getProductById(id);

    if (!product) {
      return res.status(404).json({ ok: false, error: 'Product not found' });
    }

    res.json({ ok: true, data: product });
  } catch (err) {
    handleError(res, err);
  }
}

async function create(req, res) {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json({ ok: true, data: product });
  } catch (err) {
    handleError(res, err);
  }
}

async function update(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const updated = await productService.updateProduct(id, req.body);

    if (!updated) {
      return res.status(404).json({ ok: false, error: 'Product not found' });
    }

    res.json({ ok: true, data: updated });
  } catch (err) {
    handleError(res, err);
  }
}

async function remove(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const deleted = await productService.deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({ ok: false, error: 'Product not found' });
    }

    res.json({ ok: true });
  } catch (err) {
    handleError(res, err);
  }
}

function handleError(res, err) {
  console.error(err);
  res.status(500).json({ ok: false, error: err.message });
}

module.exports = {
  getAll,
  getOne,
  create,
  update,
  remove
};
