// Order request handlers.
const orderService = require('../services/order.service');
const { success } = require('../utils/response');

async function create(req, res, next) {
  try {
    const data = await orderService.createOrder(req.body);
    return success(res, data, 'Order created', 201);
  } catch (error) {
    return next(error);
  }
}

async function getAll(req, res, next) {
  try {
    const query = {};
    if (req.query.customerId) query.customerId = req.query.customerId;
    if (req.query.status) query.status = req.query.status;
    const data = await orderService.getOrders(query);
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  try {
    const data = await orderService.getOrderById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Order not found' });
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const data = await orderService.updateOrder(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Order not found' });
    return success(res, data, 'Order updated');
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const data = await orderService.deleteOrder(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Order not found' });
    return success(res, data, 'Order deleted');
  } catch (error) {
    return next(error);
  }
}

module.exports = { create, getAll, getById, update, remove };
