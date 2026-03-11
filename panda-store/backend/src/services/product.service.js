// Product business logic with filter/search/sort.
const Product = require('../models/product.model');

function buildProductQuery(params) {
  const query = {};

  if (params.minPrice || params.maxPrice) {
    query.price = {};
    if (params.minPrice) query.price.$gte = Number(params.minPrice);
    if (params.maxPrice) query.price.$lte = Number(params.maxPrice);
  }

  if (params.model) {
    query.model = { $regex: params.model, $options: 'i' };
  }

  if (params.madeBy) {
    query.madeBy = { $regex: params.madeBy, $options: 'i' };
  }

  if (params.categoryId) {
    query.categoryId = params.categoryId;
  }

  if (params.keyword) {
    query.$or = [
      { name: { $regex: params.keyword, $options: 'i' } },
      { model: { $regex: params.keyword, $options: 'i' } },
      { madeBy: { $regex: params.keyword, $options: 'i' } },
      { description: { $regex: params.keyword, $options: 'i' } }
    ];
  }

  if (params.isActive !== undefined) {
    query.isActive = String(params.isActive) === 'true';
  }

  return query;
}

function buildSort(sort) {
  if (sort === 'price_asc') return { price: 1 };
  if (sort === 'price_desc') return { price: -1 };
  return { createdAt: -1 };
}

async function createProduct(payload) {
  return Product.create(payload);
}

async function getProducts(params = {}) {
  const query = buildProductQuery(params);
  const sort = buildSort(params.sort);
  return Product.find(query).populate('categoryId').sort(sort);
}

async function getProductById(id) {
  return Product.findById(id).populate('categoryId');
}

async function updateProduct(id, payload) {
  return Product.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
}

async function deleteProduct(id) {
  return Product.findByIdAndDelete(id);
}

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};
