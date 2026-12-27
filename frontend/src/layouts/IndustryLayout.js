import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const menuItems = [
  { label: 'Dashboard', icon: '🏠', path: '/industry/dashboard' },
  { label: 'Post Opportunity', icon: '➕', path: '/industry/post-job' },
  { label: 'My Postings', icon: '📌', path: '/industry/my-postings' },
  { label: 'Applications', icon: '👥', path: '/industry/applications' },
  { label: 'Analytics', icon: '📊', path: '/industry/analytics' },
  { label: 'Notifications', icon: '🔔', path: '/industry/notifications' },
];

const IndustryLayout = () => {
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

export default IndustryLayout;
