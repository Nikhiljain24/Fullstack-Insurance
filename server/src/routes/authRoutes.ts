import express from 'express';
import { login, logout, me, signup } from '../controllers/authController';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', me);

export default router;
