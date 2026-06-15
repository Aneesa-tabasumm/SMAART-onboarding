import { createBrowserRouter } from 'react-router-dom';
import { DashboardLayout } from './layout/DashboardLayout';
import { Dashboard } from '../features/dashboard/Dashboard';
import { EmployeeListPage } from '../features/onboarding/pages/EmployeeListPage';
import { OnboardingWizardPage } from '../features/onboarding/pages/OnboardingWizardPage';
import { EmployeeProfilePage } from '../features/employee-profile/pages/EmployeeProfilePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'onboarding', element: <EmployeeListPage /> },
      { path: 'onboarding/new', element: <OnboardingWizardPage /> },
      { path: 'onboarding/:employeeId', element: <OnboardingWizardPage /> },
      { path: 'employees/:id', element: <EmployeeProfilePage /> },
    ],
  },
]);
