import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const menuItems = [
  { label: 'Dashboard', icon: '🏠', path: '/admin/dashboard' },
  { label: 'Manage Users', icon: '👥', path: '/admin/users' },
  { label: 'All Jobs', icon: '💼', path: '/admin/jobs' },
  { label: 'Analytics', icon: '📊', path: '/admin/analytics' },
  { label: 'Notifications', icon: '🔔', path: '/admin/notifications' },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1">
        <Sidebar menuItems={menuItems} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
