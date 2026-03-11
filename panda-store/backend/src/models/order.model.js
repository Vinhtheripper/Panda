// Order model; cart status represents active cart.
const mongoose = require('mongoose');
const { ORDER_STATUS } = require('../utils/constants');

const orderSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true, index: true },
    status: {
      type: String,
      enum: [ORDER_STATUS.CART, ORDER_STATUS.PAID, ORDER_STATUS.CANCELLED],
      default: ORDER_STATUS.CART,
      index: true
    },
    totalAmount: { type: Number, default: 0, min: 0 },
    createdAt: { type: Date, default: Date.now },
    paidAt: { type: Date, default: null }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
