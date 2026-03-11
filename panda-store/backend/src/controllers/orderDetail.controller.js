// OrderDetail request handlers.
const orderDetailService = require('../services/orderDetail.service');
const { success } = require('../utils/response');

async function create(req, res, next) {
  try {
    const data = await orderDetailService.createOrderDetail(req.body);
    return success(res, data, 'Order detail created', 201);
  } catch (error) {
    return next(error);
  }
}

async function getAll(req, res, next) {
  try {
    const query = {};
    if (req.query.orderId) query.orderId = req.query.orderId;
    const data = await orderDetailService.getOrderDetails(query);
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  try {
    const data = await orderDetailService.getOrderDetailById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Order detail not found' });
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const data = await orderDetailService.updateOrderDetail(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Order detail not found' });
    return success(res, data, 'Order detail updated');
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const data = await orderDetailService.deleteOrderDetail(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Order detail not found' });
    return success(res, data, 'Order detail deleted');
  } catch (error) {
    return next(error);
  }
}

module.exports = { create, getAll, getById, update, remove };
