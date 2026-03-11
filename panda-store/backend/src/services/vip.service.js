// VIP customer ranking.
const Customer = require('../models/customer.model');

async function getVipCustomers(limit = 5) {
  return Customer.find({ isActive: true })
    .select('-password')
    .sort({ totalSpent: -1, updatedAt: -1 })
    .limit(Number(limit || 5));
}

module.exports = {
  getVipCustomers
};
