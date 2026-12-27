import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AdminLayout from '../components/layout/AdminLayout.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage.jsx';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage.jsx';
import ChangePasswordPage from '../pages/auth/ChangePasswordPage.jsx';
import DashboardPage from '../pages/dashboard/DashboardPage.jsx';

const router = createBrowserRouter([
  {
    path: '/admin',
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'reset-password/:token', element: <ResetPasswordPage /> },
      { path: 'change-password', element: <ChangePasswordPage /> },
      {
        path: '',
        element: <AdminLayout />,
        children: [{ path: 'dashboard', element: <DashboardPage /> }],
      },
    ],
  },
]);

export default function AdminRoutes() {
  return <RouterProvider router={router} />;
}
