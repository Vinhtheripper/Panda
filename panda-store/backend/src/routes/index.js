// Main API router.
const express = require('express');
const authRoutes = require('./auth.routes');
const categoryRoutes = require('./category.routes');
const productRoutes = require('./product.routes');
const employeeRoutes = require('./employee.routes');
const customerRoutes = require('./customer.routes');
const orderRoutes = require('./order.routes');
const orderDetailRoutes = require('./orderDetail.routes');
const statsRoutes = require('./stats.routes');
const vipRoutes = require('./vip.routes');
const cartRoutes = require('./cart.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/products', productRoutes);
router.use('/employees', employeeRoutes);
router.use('/customers', customerRoutes);
router.use('/orders', orderRoutes);
router.use('/order-details', orderDetailRoutes);
router.use('/stats', statsRoutes);
router.use('/', vipRoutes);
router.use('/cart', cartRoutes);

module.exports = router;
