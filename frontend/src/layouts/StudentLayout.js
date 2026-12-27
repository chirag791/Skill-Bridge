import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const menuItems = [
  { label: 'Dashboard', icon: '🏠', path: '/student/dashboard' },
  { label: 'Skill Assessment', icon: '🎯', path: '/student/assessment' },
  { label: 'Jobs & Internships', icon: '💼', path: '/student/jobs' },
  { label: 'My Applications', icon: '📋', path: '/student/applications' },
  { label: 'My Portfolio', icon: '📂', path: '/student/portfolio' },
  { label: 'Notifications', icon: '🔔', path: '/student/notifications' },
];

const StudentLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1">
        <Sidebar menuItems={menuItems} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6 overflow-y-auto lg:ml-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
