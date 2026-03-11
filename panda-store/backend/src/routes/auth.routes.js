// Auth routes.
const express = require('express');
const controller = require('../controllers/auth.controller');

const router = express.Router();

router.post('/login', controller.login);
router.post('/register-customer', controller.registerCustomer);

module.exports = router;
