// Product model optimized for search/filter/sort.
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    model: { type: String, required: true, trim: true, index: true },
    madeBy: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0, index: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    imageUrl: { type: String, default: '' },
    description: { type: String, default: '' },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', model: 'text', madeBy: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
