// Category business logic.
const Category = require('../models/category.model');

async function createCategory(payload) {
  return Category.create(payload);
}

async function getCategories(query = {}) {
  return Category.find(query).sort({ createdAt: -1 });
}

async function getCategoryById(id) {
  return Category.findById(id);
}

async function updateCategory(id, payload) {
  return Category.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
}

async function deleteCategory(id) {
  return Category.findByIdAndDelete(id);
}

module.exports = {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
};
