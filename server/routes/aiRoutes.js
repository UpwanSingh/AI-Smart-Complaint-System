/**
 * AI Analysis Routes
 * POST /api/ai/analyze - Analyze complaint using AI
 * @module routes/aiRoutes
 */

const express = require('express');
const router = express.Router();
const { analyzeComplaint } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

// AI complaint analyzer (protected route)
router.post('/analyze', protect, analyzeComplaint);

module.exports = router;
