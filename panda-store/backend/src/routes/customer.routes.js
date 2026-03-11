// Customer routes.
const express = require('express');
const controller = require('../controllers/customer.controller');
const auth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.post('/', auth, requireRole(ROLES.EMPLOYEE), controller.create);
router.get('/', auth, requireRole(ROLES.EMPLOYEE), controller.getAll);
router.get('/:id', auth, requireRole(ROLES.EMPLOYEE), controller.getById);
router.put('/:id', auth, requireRole(ROLES.EMPLOYEE), controller.update);
router.delete('/:id', auth, requireRole(ROLES.EMPLOYEE), controller.remove);

module.exports = router;
