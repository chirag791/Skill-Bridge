import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LoadingSpinner from './components/LoadingSpinner';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Landing from './pages/public/Landing';
import StudentLayout from './layouts/StudentLayout';
import IndustryLayout from './layouts/IndustryLayout';
import AcademicianLayout from './layouts/AcademicianLayout';
import AdminLayout from './layouts/AdminLayout';
import PublicPortfolio from './pages/public/PublicPortfolio';

import StudentDashboard from './pages/student/Dashboard';
import SkillAssessment from './pages/student/SkillAssessment';
import Jobs from './pages/student/Jobs';
import Applications from './pages/student/Applications';
import Portfolio from './pages/student/Portfolio';
import StudentNotifications from './pages/student/Notifications';

import IndustryDashboard from './pages/industry/Dashboard';
import PostJob from './pages/industry/PostJob';
import MyPostings from './pages/industry/MyPostings';
import ApplicationsReceived from './pages/industry/ApplicationsReceived';
import IndustryAnalytics from './pages/industry/Analytics';

import AcademicianDashboard from './pages/academician/Dashboard';
import Opportunities from './pages/academician/Opportunities';
import FDPPrograms from './pages/academician/FDPPrograms';

import AdminDashboard from './pages/admin/Dashboard';
import ManageUsers from './pages/admin/ManageUsers';
import AdminJobs from './pages/admin/AllJobs';

// Reusable notifications page for academician/industry/admin
const Notifications = StudentNotifications;

const DashboardRedirect = () => {
  const { user, isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  const paths = {
    student: '/student/dashboard',
    academician: '/academician/dashboard',
    industry: '/industry/dashboard',
    admin: '/admin/dashboard',
  };
  return <Navigate to={paths[user?.role] || '/login'} replace />;
};

const App = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/portfolio/:userId" element={<PublicPortfolio />} />
        <Route path="/dashboard" element={<DashboardRedirect />} />

        {/* Student routes */}
        <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><StudentLayout /></ProtectedRoute>}>
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="assessment" element={<SkillAssessment />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="applications" element={<Applications />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="notifications" element={<StudentNotifications />} />
        </Route>

        {/* Industry routes */}
        <Route path="/industry" element={<ProtectedRoute allowedRoles={['industry']}><IndustryLayout /></ProtectedRoute>}>
          <Route path="dashboard" element={<IndustryDashboard />} />
          <Route path="post-job" element={<PostJob />} />
          <Route path="my-postings" element={<MyPostings />} />
          <Route path="applications" element={<ApplicationsReceived />} />
          <Route path="analytics" element={<IndustryAnalytics />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>

        {/* Academician routes */}
        <Route path="/academician" element={<ProtectedRoute allowedRoles={['academician']}><AcademicianLayout /></ProtectedRoute>}>
          <Route path="dashboard" element={<AcademicianDashboard />} />
          <Route path="opportunities" element={<Opportunities />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="fdp" element={<FDPPrograms />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout /></ProtectedRoute>}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="jobs" element={<AdminJobs />} />
          <Route path="analytics" element={<AdminDashboard />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default App;
