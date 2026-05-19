/**
 * Complaint Routes
 * Defines RESTful API endpoints for complaint CRUD operations
 * All routes are protected (require JWT authentication)
 * @module routes/complaintRoutes
 */

const express = require('express');
const router = express.Router();
const {
  addComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  searchByLocation
} = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const { validateComplaint } = require('../middleware/validateComplaint');

// Search route must come BEFORE /:id to avoid conflict
router.get('/search', protect, searchByLocation);

// CRUD Routes
router.post('/', protect, validateComplaint, addComplaint);
router.get('/', protect, getAllComplaints);
router.get('/:id', protect, getComplaintById);
router.put('/:id', protect, updateComplaint);
router.delete('/:id', protect, deleteComplaint);

module.exports = router;
