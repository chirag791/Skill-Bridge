import React, { useState, useEffect } from 'react';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line, CartesianGrid } from 'recharts';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'];

const StatCard = ({ title, value, icon, color, change }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
        {change && <p className="text-xs text-green-500 mt-1 font-medium">{change}</p>}
      </div>
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-2xl`}>{icon}</div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState(null);
  const [placementStats, setPlacementStats] = useState(null);
  const [skillGaps, setSkillGaps] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [ovRes, plRes, sgRes] = await Promise.allSettled([
          api.get('/analytics/admin/overview'),
          api.get('/analytics/admin/placement-stats'),
          api.get('/analytics/admin/skill-gaps'),
        ]);
        if (ovRes.status === 'fulfilled') setOverview(ovRes.value.data.data);
        if (plRes.status === 'fulfilled') setPlacementStats(plRes.value.data.data);
        if (sgRes.status === 'fulfilled') setSkillGaps(sgRes.value.data.data?.skillGapAnalysis || []);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) return <LoadingSpinner fullPage={false} />;

  const userDistData = [
    { name: 'Students', value: overview?.users?.students || 0 },
    { name: 'Industry', value: overview?.users?.industry || 0 },
    { name: 'Faculty', value: overview?.users?.academicians || 0 },
    { name: 'Admin', value: overview?.users?.admins || 0 },
  ];

  // Transform monthly trend: API returns [{_id:{year,month}, count}]
  const rawTrend = placementStats?.monthlyApplicationTrend || [];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyTrend = rawTrend.map((item) => ({
    month: `${monthNames[(item._id?.month || 1) - 1]} ${item._id?.year || ''}`,
    count: item.count || 0,
  }));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">🏛️ Institution Dashboard</h1>
          <p className="text-white/80 mt-1">Platform-wide analytics and insights</p>
        </div>
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
        <div className="absolute -right-4 -bottom-8 w-24 h-24 bg-white/10 rounded-full"></div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={overview?.users?.students || 0} icon="🎓" color="bg-indigo-50" />
        <StatCard title="Industry Partners" value={overview?.users?.industry || 0} icon="🏢" color="bg-purple-50" />
        <StatCard title="Academicians" value={overview?.users?.academicians || 0} icon="👨‍🏫" color="bg-blue-50" />
        <StatCard title="Job Postings" value={overview?.jobs?.total || 0} icon="💼" color="bg-green-50" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Applications" value={overview?.applications?.total || 0} icon="📋" color="bg-cyan-50" />
        <StatCard title="Assessments Taken" value={overview?.assessments?.total || 0} icon="🎯" color="bg-amber-50" />
        <StatCard title="Avg Assessment Score" value={overview?.assessments?.averageScore ? `${overview.assessments.averageScore.toFixed(1)}%` : 'N/A'} icon="📊" color="bg-rose-50" />
        <StatCard title="Placement Rate" value={placementStats?.placementRate ? `${placementStats.placementRate.toFixed(1)}%` : 'N/A'} icon="🏆" color="bg-emerald-50" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User distribution pie */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">User Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={userDistData} cx="50%" cy="50%" outerRadius={75} dataKey="value"
                label={({ name, value }) => value > 0 ? `${name}: ${value}` : ''}>
                {userDistData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly trend */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Application Trend (Last 6 Months)</h3>
          {monthlyTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e0e7ff' }} />
                <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', strokeWidth: 0, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">No data available yet</div>
          )}
        </div>
      </div>

      {/* Top companies + Skill gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top companies */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">🏢 Top Recruiting Companies</h3>
          {placementStats?.topCompanies?.length > 0 ? (
            <div className="space-y-3">
              {placementStats.topCompanies.slice(0, 5).map((c, idx) => (
                <div key={c._id} className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{c._id}</p>
                    <div className="bg-gray-100 rounded-full h-1.5 mt-1">
                      <div className="h-1.5 rounded-full bg-indigo-500 transition-all"
                        style={{ width: `${Math.min(100, (c.selections / placementStats.topCompanies[0].selections) * 100)}%` }}></div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gray-600">{c.selections}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm text-center py-6">No placement data yet</p>
          )}
        </div>

        {/* Skill gaps */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">🎯 Common Skill Gaps</h3>
          {skillGaps.length > 0 ? (
            <div className="space-y-3">
              {skillGaps.slice(0, 5).map((s) => (
                <div key={s.category} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{s.category}</span>
                      <span className="text-gray-500">{Number(s.averageScore).toFixed(1)}% avg</span>
                    </div>
                    <div className="bg-gray-100 rounded-full h-2">
                      <div className="h-2 rounded-full transition-all"
                        style={{ width: `${s.averageScore}%`, background: s.averageScore < 50 ? '#ef4444' : s.averageScore < 70 ? '#eab308' : '#22c55e' }}></div>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    s.averageScore < 50 ? 'bg-red-100 text-red-700' : s.averageScore < 70 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {s.averageScore < 50 ? 'Poor' : s.averageScore < 70 ? 'Average' : 'Good'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm text-center py-6">Complete skill assessments to see gap analysis</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
