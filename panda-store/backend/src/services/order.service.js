// Order CRUD logic.
const Order = require('../models/order.model');

async function createOrder(payload) {
  return Order.create(payload);
}

async function getOrders(query = {}) {
  return Order.find(query).populate('customerId').sort({ createdAt: -1 });
}

async function getOrderById(id) {
  return Order.findById(id).populate('customerId');
}

async function updateOrder(id, payload) {
  return Order.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
}

async function deleteOrder(id) {
  return Order.findByIdAndDelete(id);
}

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
};
