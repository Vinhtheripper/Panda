// Customer request handlers.
const customerService = require('../services/customer.service');
const { success } = require('../utils/response');

async function create(req, res, next) {
  try {
    const data = await customerService.createCustomer(req.body);
    return success(res, data, 'Customer created', 201);
  } catch (error) {
    return next(error);
  }
}

async function getAll(req, res, next) {
  try {
    const data = await customerService.getCustomers();
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  try {
    const data = await customerService.getCustomerById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Customer not found' });
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const data = await customerService.updateCustomer(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Customer not found' });
    return success(res, data, 'Customer updated');
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const data = await customerService.deleteCustomer(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Customer not found' });
    return success(res, data, 'Customer deleted');
  } catch (error) {
    return next(error);
  }
}

module.exports = { create, getAll, getById, update, remove };
