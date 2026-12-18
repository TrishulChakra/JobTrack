
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getApplications } from '../api/applicationsApi';
import ApplicationList from '../components/ApplicationList';

function ApplicationListPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    async function fetchApplications() {
      try {
        const response = await getApplications();
        setApplications(response.data);
      } catch (err) {
        setError('Unable to load applications.');
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

 
return (
  <div>
    <h1>My Applications</h1>

    <nav>
      <Link to="/">Dashboard</Link>
      {' | '}
      <Link to="/applications">My Applications</Link>
      {' | '}
      <Link to="/add-application">Add Application</Link>
    </nav>

    <input
      type="text"
      placeholder="Search by company or job title..."
      value={searchTerm}
      onChange={(event) => setSearchTerm(event.target.value)}
    />
    <select
  value={statusFilter}
  onChange={(event) => setStatusFilter(event.target.value)}
>
  <option value="All">All Statuses</option>
  <option value="Applied">Applied</option>
  <option value="Interview">Interview</option>
  <option value="Offered">Offered</option>
  <option value="Rejected">Rejected</option>
</select>

    <ApplicationList
      applications={applications.filter((app) => {
  const matchesSearch =
    app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === 'All' || app.status === statusFilter;

  return matchesSearch && matchesStatus;
})}
      loading={loading}
      error={error}
      onDelete={(id) => {
        setApplications((previousApplications) =>
          previousApplications.filter((app) => app._id !== id)
        );
      }}
      onUpdate={(updatedApplication) => {
        setApplications((previousApplications) =>
          previousApplications.map((app) =>
            app._id === updatedApplication._id
              ? updatedApplication
              : app
          )
        );
      }}
    />
  </div>
);

}

export default ApplicationListPage;
