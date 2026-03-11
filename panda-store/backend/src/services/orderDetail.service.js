// OrderDetail CRUD logic.
const OrderDetail = require('../models/orderDetail.model');

async function createOrderDetail(payload) {
  return OrderDetail.create(payload);
}

async function getOrderDetails(query = {}) {
  return OrderDetail.find(query).populate('orderId productId').sort({ createdAt: -1 });
}

async function getOrderDetailById(id) {
  return OrderDetail.findById(id).populate('orderId productId');
}

async function updateOrderDetail(id, payload) {
  return OrderDetail.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
}

async function deleteOrderDetail(id) {
  return OrderDetail.findByIdAndDelete(id);
}

module.exports = {
  createOrderDetail,
  getOrderDetails,
  getOrderDetailById,
  updateOrderDetail,
  deleteOrderDetail
};
