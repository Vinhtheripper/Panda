// Customer account model.
const mongoose = require('mongoose');
const { ROLES } = require('../utils/constants');

const customerSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true },
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    avatar: { type: String, default: '' },
    totalSpent: { type: Number, default: 0, min: 0, index: true },
    role: { type: String, default: ROLES.CUSTOMER, enum: [ROLES.CUSTOMER] },
    isVIP: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Customer', customerSchema);
