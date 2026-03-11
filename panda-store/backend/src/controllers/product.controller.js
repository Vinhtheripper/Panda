// Product request handlers.
const productService = require('../services/product.service');
const { success } = require('../utils/response');

async function create(req, res, next) {
  try {
    const data = await productService.createProduct(req.body);
    return success(res, data, 'Product created', 201);
  } catch (error) {
    return next(error);
  }
}

async function getAll(req, res, next) {
  try {
    const data = await productService.getProducts(req.query);
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  try {
    const data = await productService.getProductById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Product not found' });
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const data = await productService.updateProduct(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Product not found' });
    return success(res, data, 'Product updated');
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const data = await productService.deleteProduct(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Product not found' });
    return success(res, data, 'Product deleted');
  } catch (error) {
    return next(error);
  }
}

module.exports = { create, getAll, getById, update, remove };
