// Employee account model.
const mongoose = require('mongoose');
const { ROLES } = require('../utils/constants');

const employeeSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true },
    phone: { type: String, default: '' },
    avatar: { type: String, default: '' },
    role: { type: String, default: ROLES.EMPLOYEE, enum: [ROLES.EMPLOYEE] },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Employee', employeeSchema);
