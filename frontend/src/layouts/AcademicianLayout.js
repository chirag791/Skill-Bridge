import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const menuItems = [
  { label: 'Dashboard', icon: '🏠', path: '/academician/dashboard' },
  { label: 'Opportunities', icon: '🔍', path: '/academician/opportunities' },
  { label: 'My Portfolio', icon: '📂', path: '/academician/portfolio' },
  { label: 'FDP Programs', icon: '🎓', path: '/academician/fdp' },
  { label: 'Notifications', icon: '🔔', path: '/academician/notifications' },
];

const AcademicianLayout = () => {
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

export default AcademicianLayout;
