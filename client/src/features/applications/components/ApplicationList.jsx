
import { useState } from 'react';
import {
  deleteApplication,
  updateApplication,
} from '../api/applicationsApi';

function ApplicationList({ applications, loading, error, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    companyName: '',
    jobTitle: '',
    applicationDate: '',
    status: 'Applied',
  });

  if (loading) return <p>Loading applications...</p>;
  if (error) return <p>{error}</p>;

  if (applications.length === 0) {
    return <p>No applications found. Add your first application!</p>;
  }

  function handleEdit(application) {
    setEditingId(application._id);
    setEditData({
      companyName: application.companyName,
      jobTitle: application.jobTitle,
      applicationDate: application.applicationDate.slice(0, 10),
      status: application.status,
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setEditData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleUpdate(event) {
    event.preventDefault();

    try {
      const response = await updateApplication(editingId, editData);
      onUpdate(response.data);
      setEditingId(null);
    } catch (error) {
      alert('Failed to update application.');
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmed) return;

    try {
      await deleteApplication(id);
      onDelete(id);
    } catch (error) {
      alert('Failed to delete application.');
    }
  }

  return (
    <div className="application-list">
      {applications.map((application) => (
        <div className="application-card" key={application._id}>
          {editingId === application._id ? (
            <form onSubmit={handleUpdate}>
              <input
                name="companyName"
                value={editData.companyName}
                onChange={handleChange}
                required
              />

              <input
                name="jobTitle"
                value={editData.jobTitle}
                onChange={handleChange}
                required
              />

              <input
                type="date"
                name="applicationDate"
                value={editData.applicationDate}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={editData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offered">Offered</option>
                <option value="Rejected">Rejected</option>
              </select>

              <button type="submit">Save Changes</button>
              <button type="button" onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              <h3>{application.companyName}</h3>
              <p>Job Title: {application.jobTitle}</p>
              <p>
                Application Date:{' '}
                {new Date(application.applicationDate).toLocaleDateString()}
              </p>
              <p>Status: {application.status}</p>

              <button onClick={() => handleEdit(application)}>Edit</button>
              <button onClick={() => handleDelete(application._id)}>
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ApplicationList;
