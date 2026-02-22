const orderService = require('./orders.service');
const mongoose = require('mongoose');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function getAll(req, res) {
  try {
    const orders = await orderService.getAllOrders();
    res.json({ ok: true, data: orders });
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

    const order = await orderService.getOrderById(id);

    if (!order) {
      return res.status(404).json({ ok: false, error: 'Order not found' });
    }

    res.json({ ok: true, data: order });
  } catch (err) {
    handleError(res, err);
  }
}

async function create(req, res) {
  try {
    const order = await orderService.createOrder(req.body);
    res.status(201).json({ ok: true, data: order });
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

    const updated = await orderService.updateOrder(id, req.body);

    if (!updated) {
      return res.status(404).json({ ok: false, error: 'Order not found' });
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

    const deleted = await orderService.deleteOrder(id);

    if (!deleted) {
      return res.status(404).json({ ok: false, error: 'Order not found' });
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
