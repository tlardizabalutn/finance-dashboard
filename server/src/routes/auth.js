import express from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

// POST /api/auth/register - Registrar usuario
router.post('/register', register);

// POST /api/auth/login - Iniciar sesión
router.post('/login', login);

// GET /api/auth/me - Obtener usuario actual (protegida)
router.get('/me', protect, getMe);

export default router;
