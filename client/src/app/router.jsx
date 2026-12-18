
import { createBrowserRouter } from 'react-router-dom';

import DashboardPage from '../features/dashboard/pages/DashboardPage';
import ApplicationFormPage from '../features/applications/pages/ApplicationFormPage';
import ApplicationListPage from '../features/applications/pages/ApplicationListPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardPage />,
  },
  {
    path: '/add-application',
    element: <ApplicationFormPage />,
  },
  {
    path: '/applications',
    element: <ApplicationListPage />,
  },
]);

export default router;
