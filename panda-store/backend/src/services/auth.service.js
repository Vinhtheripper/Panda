// Authentication and JWT issuance.
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Customer = require('../models/customer.model');
const Employee = require('../models/employee.model');
const env = require('../config/env');
const { ROLES } = require('../utils/constants');

function signToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email, fullName: user.fullName },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

function sanitizeUser(user) {
  const obj = user.toObject();
  delete obj.password;
  return obj;
}

async function login({ email, password }) {
  const lowerEmail = (email || '').toLowerCase();
  let user = await Customer.findOne({ email: lowerEmail });

  if (!user) {
    user = await Employee.findOne({ email: lowerEmail });
  }

  if (!user || !user.isActive) {
    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    throw err;
  }

  const token = signToken(user);
  return { token, user: sanitizeUser(user) };
}

async function registerCustomer(payload) {
  const existsInCustomer = await Customer.findOne({ email: payload.email.toLowerCase() });
  const existsInEmployee = await Employee.findOne({ email: payload.email.toLowerCase() });

  if (existsInCustomer || existsInEmployee) {
    const err = new Error('Email already exists');
    err.statusCode = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(payload.password, env.bcryptSaltRounds);
  const customer = await Customer.create({
    ...payload,
    email: payload.email.toLowerCase(),
    password: hashedPassword,
    role: ROLES.CUSTOMER
  });

  const token = signToken(customer);
  return { token, user: sanitizeUser(customer) };
}

module.exports = {
  login,
  registerCustomer
};
