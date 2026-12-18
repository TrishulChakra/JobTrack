
const Application = require('../models/Application');

// Get all applications
const getAllApplications = async () => {
  return await Application.find().sort({ createdAt: -1 });
};

// Create a new application
const createApplication = async (applicationData) => {
  const application = new Application(applicationData);

  return await application.save();
};

// Get application by ID
const getApplicationById = async (id) => {
  return await Application.findById(id);
};

// Update application
const updateApplication = async (id, updateData) => {
  return await Application.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

// Delete application
const deleteApplication = async (id) => {
  return await Application.findByIdAndDelete(id);
};

module.exports = {
  getAllApplications,
  createApplication,
  getApplicationById,
  updateApplication,
  deleteApplication,
};
