import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const StatusBadge = ({ status }) => {
  const cfg = {
    applied: 'bg-blue-100 text-blue-700',
    shortlisted: 'bg-yellow-100 text-yellow-700',
    interview_scheduled: 'bg-purple-100 text-purple-700',
    selected: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${cfg[status] || 'bg-gray-100 text-gray-700'}`}>
      {status?.replace(/_/g, ' ')}
    </span>
  );
};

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

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [recentApps, setRecentApps] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [assessment, setAssessment] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, appsRes, jobsRes, assRes] = await Promise.allSettled([
          api.get('/analytics/student/my-stats'),
          api.get('/applications/my?limit=5'),
          api.get('/jobs?limit=3'),
          api.get('/assessment/my-result'),
        ]);
        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data.data);
        if (appsRes.status === 'fulfilled') setRecentApps(appsRes.value.data.data || []);
        if (jobsRes.status === 'fulfilled') setRecommendedJobs(jobsRes.value.data.data || []);
        if (assRes.status === 'fulfilled') setAssessment(assRes.value.data.data);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) return <LoadingSpinner fullPage={false} />;

  const radarData = assessment?.skillScores?.map((s) => ({
    subject: s.category,
    score: s.percentage || 0,
  })) || [
    { subject: 'Technical', score: 0 },
    { subject: 'Aptitude', score: 0 },
    { subject: 'Communication', score: 0 },
    { subject: 'Problem Solving', score: 0 },
    { subject: 'Domain', score: 0 },
  ];

  const completeness = stats?.profileCompleteness || 0;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-white/80 mt-1">
            {user?.institution} • {user?.department} {user?.rollNumber ? `• ${user?.rollNumber}` : ''}
          </p>
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-white/90">Profile Completeness</span>
              <span className="text-sm font-bold">{completeness}%</span>
            </div>
            <div className="bg-white/20 rounded-full h-2 w-full max-w-xs">
              <div className="bg-white rounded-full h-2 transition-all duration-500"
                style={{ width: `${completeness}%` }}></div>
            </div>
          </div>
        </div>
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
        <div className="absolute -right-4 -bottom-8 w-24 h-24 bg-white/10 rounded-full"></div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Assessment Score" value={assessment ? `${assessment.overallPercentage?.toFixed(0)}%` : 'N/A'}
          icon="🎯" color="bg-indigo-50" sub={assessment?.overallLevel || 'Not taken'} />
        <StatCard title="Applications" value={stats?.totalApplications || 0} icon="📋" color="bg-blue-50" sub="Total sent" />
        <StatCard title="Shortlisted" value={stats?.shortlisted || 0} icon="⭐" color="bg-yellow-50" sub="Waiting for you" />
        <StatCard title="Selected" value={stats?.selected || 0} icon="🏆" color="bg-green-50" sub="Congratulations!" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Skill Radar */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Skill Profile</h3>
            {!assessment && (
              <Link to="/student/assessment" className="text-xs text-indigo-600 font-medium hover:underline">Take Test →</Link>
            )}
          </div>
          {assessment ? (
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e0e7ff" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-center">
              <div className="text-4xl mb-3">🎯</div>
              <p className="text-gray-500 text-sm font-medium">No assessment taken yet</p>
              <Link to="/student/assessment"
                className="mt-3 px-4 py-2 rounded-lg text-white text-sm font-medium"
                style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                Start Assessment
              </Link>
            </div>
          )}
        </div>

        {/* Recent Applications */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Recent Applications</h3>
            <Link to="/student/applications" className="text-xs text-indigo-600 font-medium hover:underline">View all →</Link>
          </div>
          {recentApps.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <div className="text-4xl mb-3">📋</div>
              <p className="text-gray-500 text-sm">No applications yet</p>
              <Link to="/student/jobs" className="mt-3 text-indigo-600 text-sm font-medium hover:underline">Browse jobs →</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentApps.map((app) => (
                <div key={app._id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{app.jobId?.title || 'Job'}</p>
                    <p className="text-xs text-gray-500">{app.jobId?.company || app.jobId?.postedBy?.companyName}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">{new Date(app.appliedAt || app.createdAt).toLocaleDateString('en-IN')}</span>
                    <StatusBadge status={app.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommended Jobs */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">Recommended Opportunities</h3>
          <Link to="/student/jobs" className="text-xs text-indigo-600 font-medium hover:underline">View all →</Link>
        </div>
        {recommendedJobs.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">No jobs available right now</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedJobs.map((job) => (
              <div key={job._id} className="border border-gray-100 rounded-xl p-4 hover:border-indigo-200 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-xl">💼</div>
                  <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full font-medium capitalize">{job.type}</span>
                </div>
                <h4 className="font-semibold text-gray-800 text-sm">{job.title}</h4>
                <p className="text-gray-500 text-xs mt-1">{job.company || job.postedBy?.companyName}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
                  <span>📍 {job.location}</span>
                  {job.stipend && <span>💰 ₹{job.stipend}/mo</span>}
                </div>
                <button onClick={() => navigate('/student/jobs')}
                  className="mt-3 w-full py-1.5 rounded-lg text-indigo-600 text-xs font-medium border border-indigo-200 hover:bg-indigo-50 transition-colors">
                  View & Apply
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
