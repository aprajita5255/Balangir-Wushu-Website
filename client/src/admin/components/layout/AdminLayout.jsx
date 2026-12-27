import React, { useContext, useState } from 'react';
import { Navigate, Outlet, useNavigate, useLocation } from 'react-router-dom';
import AdminSidebar from './AdminSidebar.jsx';
import AdminHeader from './AdminHeader.jsx';
import { ToastContainer } from '../common/Toast.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { ThemeContext } from '../../../context/themeContext.js';

export default function AdminLayout({ children }) {
  const { user, logout, isAuthenticated, loading } = useAuth();
  const { toggleTheme } = useContext(ThemeContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-background flex items-center justify-center">
        <span className="material-symbols-outlined text-crimson-text text-3xl animate-pulse">
          loading
        </span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-dark-background text-dark-on-background">
      <AdminHeader
        user={user}
        onThemeToggle={toggleTheme}
        onSidebarToggle={() => setSidebarOpen((prev) => !prev)}
        onLogout={handleLogout}
      />
      <div className="flex">
        <AdminSidebar
          activePath={location.pathname}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onItemClick={(path) => {
            navigate(path);
            setSidebarOpen(false);
          }}
          onLogout={handleLogout}
          user={user}
        />
        <main className="flex-1 p-6 md:ml-64 min-w-0">{children || <Outlet />}</main>
      </div>
      <ToastContainer />
    </div>
  );
}
