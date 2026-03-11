// Category routes.
const express = require('express');
const controller = require('../controllers/category.controller');
const auth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', auth, requireRole(ROLES.EMPLOYEE), controller.create);
router.put('/:id', auth, requireRole(ROLES.EMPLOYEE), controller.update);
router.delete('/:id', auth, requireRole(ROLES.EMPLOYEE), controller.remove);

module.exports = router;
