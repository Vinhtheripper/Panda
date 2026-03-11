// Revenue statistics for employees.
const Order = require('../models/order.model');
const { ORDER_STATUS } = require('../utils/constants');

function buildGroupStage(groupBy) {
  if (groupBy === 'month') {
    return {
      _id: {
        year: { $year: '$order.paidAt' },
        month: { $month: '$order.paidAt' }
      }
    };
  }

  if (groupBy === 'day') {
    return {
      _id: {
        year: { $year: '$order.paidAt' },
        month: { $month: '$order.paidAt' },
        day: { $dayOfMonth: '$order.paidAt' }
      }
    };
  }

  return {
    _id: {
      categoryId: '$product.categoryId',
      categoryName: '$category.name'
    }
  };
}

async function getRevenueStatistics({ from, to, groupBy = 'category' }) {
  const match = { status: ORDER_STATUS.PAID };

  if (from || to) {
    match.paidAt = {};
    if (from) match.paidAt.$gte = new Date(from);
    if (to) match.paidAt.$lte = new Date(to);
  }

  const result = await Order.aggregate([
    { $match: match },
    {
      $lookup: {
        from: 'orderdetails',
        localField: '_id',
        foreignField: 'orderId',
        as: 'items'
      }
    },
    { $unwind: '$items' },
    {
      $lookup: {
        from: 'products',
        localField: 'items.productId',
        foreignField: '_id',
        as: 'product'
      }
    },
    { $unwind: '$product' },
    {
      $lookup: {
        from: 'categories',
        localField: 'product.categoryId',
        foreignField: '_id',
        as: 'category'
      }
    },
    { $unwind: { path: '$category', preserveNullAndEmptyArrays: true } },
    {
      $project: {
        order: '$$ROOT',
        product: '$product',
        category: '$category',
        subTotal: '$items.subTotal',
        quantity: '$items.quantity'
      }
    },
    {
      $group: {
        ...buildGroupStage(groupBy),
        revenue: { $sum: '$subTotal' },
        soldQuantity: { $sum: '$quantity' },
        orderCount: { $sum: 1 }
      }
    },
    { $sort: { revenue: -1 } }
  ]);

  return result;
}

module.exports = {
  getRevenueStatistics
};
