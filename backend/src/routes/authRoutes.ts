import { Router } from 'express';
import { register, login } from '../controllers/authController';

const router = Router();
router.post('/registrarse', register);
router.post('/ingresar', login);

export default router;