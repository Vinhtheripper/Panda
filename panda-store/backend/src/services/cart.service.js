// Cart workflow: current cart, add/update/remove item, checkout.
const mongoose = require('mongoose');
const Order = require('../models/order.model');
const OrderDetail = require('../models/orderDetail.model');
const Product = require('../models/product.model');
const Customer = require('../models/customer.model');
const { ORDER_STATUS } = require('../utils/constants');

async function ensureCart(customerId, session = null) {
  let cart = await Order.findOne({ customerId, status: ORDER_STATUS.CART }).session(session);
  if (!cart) {
    cart = await Order.create([{ customerId, status: ORDER_STATUS.CART, totalAmount: 0 }], { session });
    return cart[0];
  }
  return cart;
}

async function recalculateTotal(orderId, session = null) {
  const items = await OrderDetail.find({ orderId }).session(session);
  const total = items.reduce((sum, item) => sum + item.subTotal, 0);
  await Order.findByIdAndUpdate(orderId, { totalAmount: total }, { session });
  return total;
}

async function getCurrentCart(customerId) {
  const cart = await ensureCart(customerId);
  const items = await OrderDetail.find({ orderId: cart._id }).populate('productId');
  const totalAmount = items.reduce((sum, item) => sum + item.subTotal, 0);
  return { cart, items, totalAmount };
}

async function addToCart(customerId, { productId, quantity }) {
  const qty = Number(quantity || 1);
  if (qty <= 0) {
    const err = new Error('Quantity must be greater than 0');
    err.statusCode = 400;
    throw err;
  }

  const product = await Product.findById(productId);
  if (!product || !product.isActive) {
    const err = new Error('Product not found');
    err.statusCode = 404;
    throw err;
  }

  const cart = await ensureCart(customerId);
  let item = await OrderDetail.findOne({ orderId: cart._id, productId });

  if (item) {
    const nextQuantity = item.quantity + qty;
    if (nextQuantity > product.stock) {
      const err = new Error('Not enough stock');
      err.statusCode = 400;
      throw err;
    }
    item.quantity = nextQuantity;
    item.subTotal = item.quantity * item.priceSnapshot;
    await item.save();
  } else {
    if (qty > product.stock) {
      const err = new Error('Not enough stock');
      err.statusCode = 400;
      throw err;
    }
    item = await OrderDetail.create({
      orderId: cart._id,
      productId: product._id,
      productNameSnapshot: product.name,
      priceSnapshot: product.price,
      quantity: qty,
      subTotal: product.price * qty
    });
  }

  const totalAmount = await recalculateTotal(cart._id);
  return { item, totalAmount };
}

async function updateCartItem(customerId, itemId, { quantity }) {
  const qty = Number(quantity || 1);
  if (qty <= 0) {
    const err = new Error('Quantity must be greater than 0');
    err.statusCode = 400;
    throw err;
  }

  const cart = await ensureCart(customerId);
  const item = await OrderDetail.findOne({ _id: itemId, orderId: cart._id });

  if (!item) {
    const err = new Error('Cart item not found');
    err.statusCode = 404;
    throw err;
  }

  const product = await Product.findById(item.productId);
  if (!product || qty > product.stock) {
    const err = new Error('Not enough stock');
    err.statusCode = 400;
    throw err;
  }

  item.quantity = qty;
  item.subTotal = qty * item.priceSnapshot;
  await item.save();

  const totalAmount = await recalculateTotal(cart._id);
  return { item, totalAmount };
}

async function removeCartItem(customerId, itemId) {
  const cart = await ensureCart(customerId);
  const deleted = await OrderDetail.findOneAndDelete({ _id: itemId, orderId: cart._id });
  if (!deleted) {
    const err = new Error('Cart item not found');
    err.statusCode = 404;
    throw err;
  }

  const totalAmount = await recalculateTotal(cart._id);
  return { totalAmount };
}

async function checkout(customerId) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const cart = await Order.findOne({ customerId, status: ORDER_STATUS.CART }).session(session);
    if (!cart) {
      const err = new Error('Cart not found');
      err.statusCode = 404;
      throw err;
    }

    const items = await OrderDetail.find({ orderId: cart._id }).session(session);
    if (!items.length) {
      const err = new Error('Cart is empty');
      err.statusCode = 400;
      throw err;
    }

    let totalAmount = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId).session(session);
      if (!product || product.stock < item.quantity) {
        const err = new Error(`Not enough stock for ${item.productNameSnapshot}`);
        err.statusCode = 400;
        throw err;
      }
      product.stock -= item.quantity;
      await product.save({ session });
      totalAmount += item.subTotal;
    }

    cart.status = ORDER_STATUS.PAID;
    cart.totalAmount = totalAmount;
    cart.paidAt = new Date();
    await cart.save({ session });

    const customer = await Customer.findById(customerId).session(session);
    customer.totalSpent = (customer.totalSpent || 0) + totalAmount;
    customer.isVIP = customer.totalSpent >= 5000;
    await customer.save({ session });

    await session.commitTransaction();
    session.endSession();

    const paidOrder = await Order.findById(cart._id).populate('customerId');
    return { order: paidOrder, totalAmount };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
}

module.exports = {
  getCurrentCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  checkout
};
