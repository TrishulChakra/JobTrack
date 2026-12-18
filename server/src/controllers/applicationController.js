
const applicationService = require('../services/applicationService');

// Get all applications
const getApplications = async (req, res, next) => {
  try {
    const applications = await applicationService.getAllApplications();

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

// Create application
const createApplication = async (req, res, next) => {
  try {
    const application = await applicationService.createApplication(req.body);

    res.status(201).json({
      success: true,
      message: 'Application created successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// Get application by ID
const getApplication = async (req, res, next) => {
  try {
    const application = await applicationService.getApplicationById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// Update application
const updateApplication = async (req, res, next) => {
  try {
    const application = await applicationService.updateApplication(
      req.params.id,
      req.body
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Application updated successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// Delete application
const deleteApplication = async (req, res, next) => {
  try {
    const application = await applicationService.deleteApplication(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  createApplication,
  getApplication,
  updateApplication,
  deleteApplication,
};
