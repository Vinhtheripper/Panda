// Employee CRUD logic.
const bcrypt = require('bcryptjs');
const Employee = require('../models/employee.model');
const env = require('../config/env');

async function createEmployee(payload) {
  const hashedPassword = await bcrypt.hash(payload.password, env.bcryptSaltRounds);
  return Employee.create({ ...payload, password: hashedPassword });
}

async function getEmployees() {
  return Employee.find().sort({ createdAt: -1 });
}

async function getEmployeeById(id) {
  return Employee.findById(id);
}

async function updateEmployee(id, payload) {
  const nextPayload = { ...payload };
  if (payload.password) {
    nextPayload.password = await bcrypt.hash(payload.password, env.bcryptSaltRounds);
  }
  return Employee.findByIdAndUpdate(id, nextPayload, { new: true, runValidators: true });
}

async function deleteEmployee(id) {
  return Employee.findByIdAndDelete(id);
}

module.exports = {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
};
