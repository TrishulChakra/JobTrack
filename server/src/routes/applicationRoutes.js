
const express = require('express');
const router = express.Router();

const {
  getApplications,
  createApplication,
  getApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

const validateApplication = require('../validators/applicationValidator');

// Get all applications
router.get('/', getApplications);

// Create application (with validation)
router.post('/', validateApplication, createApplication);

// Get one application
router.get('/:id', getApplication);

// Update application (with validation)
router.put('/:id', validateApplication, updateApplication);

// Delete application
router.delete('/:id', deleteApplication);

module.exports = router;
