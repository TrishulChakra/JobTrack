
import http from '../../../services/http';
// Get all applications
export const getApplications = async () => {
  const response = await http.get('/applications');
  return response.data;
};

// Create a new application
export const createApplication = async (applicationData) => {
  const response = await http.post('/applications', applicationData);
  return response.data;
};

// Get application by ID
export const getApplicationById = async (id) => {
  const response = await http.get(`/applications/${id}`);
  return response.data;
};

// Update an application
export const updateApplication = async (id, updateData) => {
  const response = await http.put(`/applications/${id}`, updateData);
  return response.data;
};

// Delete an application
export const deleteApplication = async (id) => {
  const response = await http.delete(`/applications/${id}`);
  return response.data;
};
