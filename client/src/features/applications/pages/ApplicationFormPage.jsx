
import { Link } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';

function ApplicationFormPage() {
  return (
    <div>
      <h1>JobTrack</h1>

      <nav>
        <Link to="/">Dashboard</Link>
        {' | '}
        <Link to="/add-application">Add Application</Link>
      </nav>

      <h2>Add Application</h2>
      <p>Enter the details of your job application below.</p>

      <ApplicationForm />
    </div>
  );
}

export default ApplicationFormPage;
