import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd'];

const StatCard = ({ title, value, icon, color, sub }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-2xl`}>{icon}</div>
    </div>
  </div>
);

const IndustryDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [myJobs, setMyJobs] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, jobsRes] = await Promise.allSettled([
          api.get('/analytics/industry/my-stats'),
          api.get('/jobs/my/posted?limit=5'),
        ]);
        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data.data);
        if (jobsRes.status === 'fulfilled') {
          const jobs = jobsRes.value.data.data || [];
          setMyJobs(jobs.slice(0, 5));
        }
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) return <LoadingSpinner fullPage={false} />;

  const funnelData = [
    { name: 'Applied', value: stats?.applicationFunnel?.total || 0 },
    { name: 'Shortlisted', value: stats?.applicationFunnel?.shortlisted || 0 },
    { name: 'Interviewed', value: stats?.applicationFunnel?.interviewScheduled || 0 },
    { name: 'Selected', value: stats?.applicationFunnel?.selected || 0 },
  ];

  const pieData = [
    { name: 'Active', value: stats?.activeJobs || 0 },
    { name: 'Closed', value: (stats?.totalJobsPosted || 0) - (stats?.activeJobs || 0) },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome */}
      <div className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">Welcome, {user?.companyName || user?.name}! 🏢</h1>
          <p className="text-white/80 mt-1">{user?.designation} • {user?.name}</p>
          <Link to="/industry/post-job"
            className="mt-4 inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
            ➕ Post New Opportunity
          </Link>
        </div>
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
        <div className="absolute -right-4 -bottom-8 w-24 h-24 bg-white/10 rounded-full"></div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Postings" value={stats?.totalJobsPosted || 0} icon="📌" color="bg-indigo-50" />
        <StatCard title="Total Applications" value={stats?.applicationFunnel?.total || 0} icon="📋" color="bg-blue-50" />
        <StatCard title="Shortlisted" value={stats?.applicationFunnel?.shortlisted || 0} icon="⭐" color="bg-yellow-50" />
        <StatCard title="Selected" value={stats?.applicationFunnel?.selected || 0} icon="✅" color="bg-green-50" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funnel */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Application Funnel</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={funnelData} barSize={40}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e0e7ff', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Job status pie */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Job Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* My Postings */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">Recent Postings</h3>
          <Link to="/industry/my-postings" className="text-xs text-indigo-600 font-medium hover:underline">View all →</Link>
        </div>
        {myJobs.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📌</div>
            <p className="text-gray-500 text-sm">No postings yet</p>
            <Link to="/industry/post-job" className="mt-2 text-indigo-600 text-sm font-medium hover:underline inline-block">Post your first opportunity →</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr className="text-xs text-gray-500 uppercase tracking-wide">
                  <th className="text-left pb-3 font-semibold">Title</th>
                  <th className="text-left pb-3 font-semibold">Type</th>
                  <th className="text-left pb-3 font-semibold">Deadline</th>
                  <th className="text-left pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {myJobs.map((job) => (
                  <tr key={job._id} className="hover:bg-gray-50">
                    <td className="py-3 font-medium text-gray-800">{job.title}</td>
                    <td className="py-3">
                      <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full capitalize">{job.type?.replace('_', ' ')}</span>
                    </td>
                    <td className="py-3 text-gray-500 text-xs">{job.applicationDeadline ? new Date(job.applicationDeadline).toLocaleDateString('en-IN') : '—'}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${job.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default IndustryDashboard;
