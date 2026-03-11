// Cart handlers for customers.
const cartService = require('../services/cart.service');
const { success } = require('../utils/response');

async function getCurrent(req, res, next) {
  try {
    const data = await cartService.getCurrentCart(req.user.id);
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function add(req, res, next) {
  try {
    const data = await cartService.addToCart(req.user.id, req.body);
    return success(res, data, 'Item added to cart');
  } catch (error) {
    return next(error);
  }
}

async function updateItem(req, res, next) {
  try {
    const data = await cartService.updateCartItem(req.user.id, req.params.itemId, req.body);
    return success(res, data, 'Cart item updated');
  } catch (error) {
    return next(error);
  }
}

async function removeItem(req, res, next) {
  try {
    const data = await cartService.removeCartItem(req.user.id, req.params.itemId);
    return success(res, data, 'Cart item removed');
  } catch (error) {
    return next(error);
  }
}

async function checkout(req, res, next) {
  try {
    const data = await cartService.checkout(req.user.id);
    return success(res, data, 'Checkout successful');
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getCurrent,
  add,
  updateItem,
  removeItem,
  checkout
};
