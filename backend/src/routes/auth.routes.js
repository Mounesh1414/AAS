import express from 'express';
import { register, login, getMe } from '../controllers/auth.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';
import { validateEmail, validatePassword } from '../middleware/validate.middleware.js';

const router = express.Router();

router.post('/register', validateEmail, validatePassword, register);
router.post('/login', validateEmail, validatePassword, login);
router.get('/me', verifyToken, getMe);

export default router;
