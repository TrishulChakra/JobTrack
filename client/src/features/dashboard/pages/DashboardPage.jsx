
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import StatsCard from '../components/StatsCard';
import { getApplications } from '../../applications/api/applicationsApi';

function DashboardPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchApplications() {
      try {
        const response = await getApplications();
        setApplications(response.data);
      } catch (err) {
        setError('Unable to load dashboard data.');
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  const totalApplications = applications.length;
  const interviews = applications.filter(
    (app) => app.status === 'Interview'
  ).length;
  const offers = applications.filter(
    (app) => app.status === 'Offered'
  ).length;
  const rejected = applications.filter(
    (app) => app.status === 'Rejected'
  ).length;

  return (
    <div>
      <h1>JobTrack</h1>
      <p>Welcome to your job application tracker!</p>

      <nav>
  <Link to="/">Dashboard</Link>
  {' | '}
  <Link to="/applications">My Applications</Link>
  {' | '}
  <Link to="/add-application">Add Application</Link>
</nav>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className="stats-container">
          <StatsCard title="Total Applications" value={totalApplications} />
          <StatsCard title="Interviews" value={interviews} />
          <StatsCard title="Offers" value={offers} />
          <StatsCard title="Rejected" value={rejected} />
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
