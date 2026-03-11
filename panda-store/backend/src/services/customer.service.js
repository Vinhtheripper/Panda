// Customer CRUD logic.
const bcrypt = require('bcryptjs');
const Customer = require('../models/customer.model');
const env = require('../config/env');

async function createCustomer(payload) {
  const hashedPassword = await bcrypt.hash(payload.password, env.bcryptSaltRounds);
  return Customer.create({ ...payload, password: hashedPassword });
}

async function getCustomers() {
  return Customer.find().sort({ createdAt: -1 });
}

async function getCustomerById(id) {
  return Customer.findById(id);
}

async function updateCustomer(id, payload) {
  const nextPayload = { ...payload };
  if (payload.password) {
    nextPayload.password = await bcrypt.hash(payload.password, env.bcryptSaltRounds);
  }
  return Customer.findByIdAndUpdate(id, nextPayload, { new: true, runValidators: true });
}

async function deleteCustomer(id) {
  return Customer.findByIdAndDelete(id);
}

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer
};
