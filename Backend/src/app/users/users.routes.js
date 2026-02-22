const express = require('express');
const controller = require('./users.controller');

const router = express.Router();

// GET all users
router.get('/', (req, res) => controller.getAll(req, res));

// GET one user
router.get('/:id', (req, res) => controller.getOne(req, res));

// UPDATE user
router.put('/:id', (req, res) => controller.update(req, res));
router.patch('/:id', (req, res) => controller.update(req, res));

// LOGIN
router.post('/login', (req, res) => controller.login(req, res));

// REQUEST password reset
router.post('/request-password-reset', (req, res) => controller.requestPasswordReset(req, res));

// RESET password
router.post('/reset-password', (req, res) => controller.resetPassword(req, res));

module.exports = router;
