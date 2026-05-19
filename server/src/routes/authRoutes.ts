import express from 'express';
import { login, logout, me, signup } from '../controllers/authController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);

// Secured routes
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, me);

export default router;
