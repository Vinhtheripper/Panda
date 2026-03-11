// Revenue statistics routes.
const express = require('express');
const controller = require('../controllers/stats.controller');
const auth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.get('/revenue', auth, requireRole(ROLES.EMPLOYEE), controller.revenue);

module.exports = router;
