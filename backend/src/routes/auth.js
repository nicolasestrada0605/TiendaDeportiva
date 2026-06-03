const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate } = require('../middlewares/auth');
const validate = require('../middlewares/validator');

const registerSchema = {
  nombre: [{ required: true }, { minLength: 2 }, { maxLength: 100 }],
  apellido: [{ required: true }, { minLength: 2 }, { maxLength: 100 }],
  correo: [{ required: true }, { type: 'email' }],
  password: [{ required: true }, { minLength: 6 }],
  telefono: [{ maxLength: 20 }],
};

const loginSchema = {
  correo: [{ required: true }, { type: 'email' }],
  password: [{ required: true }],
};

const passwordSchema = {
  currentPassword: [{ required: true }],
  newPassword: [{ required: true }, { minLength: 6 }],
};

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.get('/profile', authenticate, authController.profile);
router.post('/refresh-token', authenticate, authController.refreshToken);
router.put('/change-password', authenticate, validate(passwordSchema), authController.changePassword);
router.post('/forgot-password', validate({ correo: [{ required: true }, { type: 'email' }] }), authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

module.exports = router;
