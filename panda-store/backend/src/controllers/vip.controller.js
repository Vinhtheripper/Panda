// VIP customer handlers.
const vipService = require('../services/vip.service');
const { success } = require('../utils/response');

async function getVipCustomers(req, res, next) {
  try {
    const data = await vipService.getVipCustomers(req.query.limit);
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getVipCustomers
};
