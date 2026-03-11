// VIP routes.
const express = require('express');
const controller = require('../controllers/vip.controller');
const auth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.get('/vip-customers', auth, requireRole(ROLES.EMPLOYEE), controller.getVipCustomers);

module.exports = router;
