/**
 * Authentication Routes
 * POST /api/auth/signup  - Register new user
 * POST /api/auth/login   - Login user
 * GET  /api/auth/me      - Get current user profile
 * @module routes/authRoutes
 */

const express = require('express');
const router = express.Router();
const { signup, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/signup', signup);
router.post('/login', login);

// Protected routes
router.get('/me', protect, getMe);

module.exports = router;
