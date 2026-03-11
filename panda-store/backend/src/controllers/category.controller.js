// Category request handlers.
const categoryService = require('../services/category.service');
const { success } = require('../utils/response');

async function create(req, res, next) {
  try {
    const data = await categoryService.createCategory(req.body);
    return success(res, data, 'Category created', 201);
  } catch (error) {
    return next(error);
  }
}

async function getAll(req, res, next) {
  try {
    const data = await categoryService.getCategories();
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  try {
    const data = await categoryService.getCategoryById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Category not found' });
    return success(res, data);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const data = await categoryService.updateCategory(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Category not found' });
    return success(res, data, 'Category updated');
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const data = await categoryService.deleteCategory(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Category not found' });
    return success(res, data, 'Category deleted');
  } catch (error) {
    return next(error);
  }
}

module.exports = { create, getAll, getById, update, remove };
