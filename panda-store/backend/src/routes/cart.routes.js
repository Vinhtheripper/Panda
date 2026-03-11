// Cart routes for customers.
const express = require('express');
const controller = require('../controllers/cart.controller');
const auth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.use(auth, requireRole(ROLES.CUSTOMER));
router.get('/current', controller.getCurrent);
router.post('/add', controller.add);
router.put('/item/:itemId', controller.updateItem);
router.delete('/item/:itemId', controller.removeItem);
router.post('/checkout', controller.checkout);

module.exports = router;
