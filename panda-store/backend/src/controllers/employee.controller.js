// Employee request handlers.
const employeeService = require('../services/employee.service');
const { success } = require('../utils/response');

async function create(req, res, next) {
  try {
    const data = await employeeService.createEmployee(req.body);
    return success(res, data, 'Employee created', 201);
  } catch (error) {
    return next(error);
  }
}

async function getAll(req, res, next) {
  try {
    const data = await employeeService.getEmployees();
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  try {
    const data = await employeeService.getEmployeeById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Employee not found' });
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const data = await employeeService.updateEmployee(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Employee not found' });
    return success(res, data, 'Employee updated');
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const data = await employeeService.deleteEmployee(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Employee not found' });
    return success(res, data, 'Employee deleted');
  } catch (error) {
    return next(error);
  }
}

module.exports = { create, getAll, getById, update, remove };
