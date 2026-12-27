import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'];

const IndustryAnalytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/analytics/industry/my-stats');
        setStats(data.data);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner fullPage={false} />;

  const funnelData = [
    { name: 'Applied', value: stats?.applicationFunnel?.total || 0 },
    { name: 'Shortlisted', value: stats?.applicationFunnel?.shortlisted || 0 },
    { name: 'Interviewed', value: stats?.applicationFunnel?.interviewScheduled || 0 },
    { name: 'Selected', value: stats?.applicationFunnel?.selected || 0 },
  ];

  // Build job type breakdown from jobBreakdown array
  const jobTypeMap = {};
  (stats?.jobBreakdown || []).forEach((j) => {
    const t = j.type || 'unknown';
    jobTypeMap[t] = (jobTypeMap[t] || 0) + 1;
  });
  const jobTypeData = Object.keys(jobTypeMap).length > 0
    ? Object.entries(jobTypeMap).map(([name, value]) => ({ name: name.replace('_', ' '), value }))
    : [{ name: 'No data', value: 1 }];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">📊 My Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Track the performance of your postings</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Jobs Posted', value: stats?.totalJobsPosted || 0, icon: '📌', color: 'bg-indigo-50' },
          { label: 'Total Applications', value: stats?.applicationFunnel?.total || 0, icon: '📋', color: 'bg-blue-50' },
          { label: 'Shortlisted', value: stats?.applicationFunnel?.shortlisted || 0, icon: '⭐', color: 'bg-yellow-50' },
          { label: 'Successfully Selected', value: stats?.applicationFunnel?.selected || 0, icon: '✅', color: 'bg-green-50' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 ${s.color} rounded-xl flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
            <p className="text-2xl font-bold text-gray-800">{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Application Funnel</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={funnelData} barSize={45}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e0e7ff' }} />
              <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Opportunity Type Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={jobTypeData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {jobTypeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {stats?.applicationFunnel && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">📈 Performance Metrics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Application-to-Shortlist Rate', value: stats.applicationFunnel.total > 0 ? `${((stats.applicationFunnel.shortlisted / stats.applicationFunnel.total) * 100).toFixed(1)}%` : '—' },
              { label: 'Shortlist-to-Selection Rate', value: stats.applicationFunnel.shortlisted > 0 ? `${((stats.applicationFunnel.selected / stats.applicationFunnel.shortlisted) * 100).toFixed(1)}%` : '—' },
              { label: 'Overall Selection Rate', value: stats.applicationFunnel.total > 0 ? `${((stats.applicationFunnel.selected / stats.applicationFunnel.total) * 100).toFixed(1)}%` : '—' },
            ].map((m) => (
              <div key={m.label} className="bg-indigo-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-indigo-700">{m.value}</p>
                <p className="text-xs text-indigo-600 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IndustryAnalytics;
