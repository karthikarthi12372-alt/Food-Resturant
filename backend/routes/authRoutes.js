import express from 'express';
import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  getAllUsers,
  updateUserRole,
} from '../controllers/authController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.route('/profile').get(protect, getProfile).put(protect, updateProfile);
router.route('/users').get(protect, adminOnly, getAllUsers);
router.route('/users/:id/role').put(protect, adminOnly, updateUserRole);

export default router;
