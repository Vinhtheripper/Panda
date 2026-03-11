// Revenue statistics handlers.
const statsService = require('../services/stats.service');
const { success } = require('../utils/response');

async function revenue(req, res, next) {
  try {
    const data = await statsService.getRevenueStatistics(req.query);
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  revenue
};
