// Authentication handlers.
const authService = require('../services/auth.service');
const { success } = require('../utils/response');

async function login(req, res, next) {
  try {
    const data = await authService.login(req.body);
    return success(res, data, 'Login successful');
  } catch (error) {
    return next(error);
  }
}

async function registerCustomer(req, res, next) {
  try {
    const data = await authService.registerCustomer(req.body);
    return success(res, data, 'Register successful', 201);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  login,
  registerCustomer
};
