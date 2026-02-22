const Order = require('./orders.model');

async function getAllOrders() {
  return await Order.find({ isDeleted: false }).sort({ createdAt: -1 });
}

async function getOrderById(id) {
  return await Order.findOne({ _id: id, isDeleted: false });
}

async function createOrder(data) {
  const order = new Order(data);
  return await order.save();
}

async function updateOrder(id, data) {
  // Viktigt: pre('save') körs inte här
  // Om du vill räkna om totalen måste vi göra det manuellt
  const updated = await Order.findOneAndUpdate(
    { _id: id, isDeleted: false },
    data,
    { new: true, runValidators: true }
  );

  return updated;
}

async function deleteOrder(id) {
  // Soft delete
  return await Order.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );
}

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
};
