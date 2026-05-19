/**
 * Complaint Validation Middleware
 * Validates required fields and email format before processing
 * @module middleware/validateComplaint
 */

const validateComplaint = (req, res, next) => {
  const { name, email, title, description, category, location } = req.body;
  const errors = [];

  // Check required fields
  if (!name || name.trim() === '') errors.push('Name is required');
  if (!email || email.trim() === '') errors.push('Email is required');
  if (!title || title.trim() === '') errors.push('Complaint title is required');
  if (!description || description.trim() === '') errors.push('Description is required');
  if (!category || category.trim() === '') errors.push('Category is required');
  if (!location || location.trim() === '') errors.push('Location is required');

  // Validate email format
  if (email) {
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      errors.push('Please enter a valid email address');
    }
  }

  // Validate category values
  const validCategories = [
    'Water Supply',
    'Electricity',
    'Sanitation',
    'Roads & Infrastructure',
    'Public Safety',
    'Noise Pollution',
    'Other'
  ];
  if (category && !validCategories.includes(category)) {
    errors.push(`Invalid category. Must be one of: ${validCategories.join(', ')}`);
  }

  // Return errors if any
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      messages: errors
    });
  }

  next();
};

module.exports = { validateComplaint };
