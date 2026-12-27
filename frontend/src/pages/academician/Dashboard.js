import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';

const AcademicianDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [portfolio, setPortfolio] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [jobsRes, portRes] = await Promise.allSettled([
          api.get('/jobs?type=research&limit=6'),
          api.get('/portfolio/my'),
        ]);
        if (jobsRes.status === 'fulfilled') setJobs(jobsRes.value.data.data || []);
        if (portRes.status === 'fulfilled') setPortfolio(portRes.value.data.data);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) return <LoadingSpinner fullPage={false} />;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome */}
      <div className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">Welcome, {user?.name}! 👨‍🏫</h1>
          <p className="text-white/80 mt-1">{user?.designation || 'Faculty'} • {user?.institution} • {user?.department}</p>
        </div>
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
        <div className="absolute -right-4 -bottom-8 w-24 h-24 bg-white/10 rounded-full"></div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Portfolio Projects', value: portfolio?.projects?.length || 0, icon: '💻', color: 'bg-indigo-50' },
          { label: 'Certifications', value: portfolio?.certifications?.length || 0, icon: '🏅', color: 'bg-blue-50' },
          { label: 'Achievements', value: portfolio?.achievements?.length || 0, icon: '🏆', color: 'bg-amber-50' },
          { label: 'Available Opportunities', value: jobs.length, icon: '🔍', color: 'bg-green-50' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 ${s.color} rounded-xl flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
            <p className="text-2xl font-bold text-gray-800">{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Research & Collaboration opportunities */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Research & Collaboration</h3>
            <Link to="/academician/opportunities" className="text-xs text-indigo-600 font-medium hover:underline">View all →</Link>
          </div>
          {jobs.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">🔍</div>
              <p className="text-gray-500 text-sm">No research opportunities right now</p>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.slice(0, 4).map((job) => (
                <div key={job._id} className="p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <p className="font-medium text-gray-800 text-sm">{job.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{job.company || job.postedBy?.companyName}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                    <span>📍 {job.location}</span>
                    <span>💻 {job.mode}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* My Portfolio preview */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">My Portfolio</h3>
            <Link to="/academician/portfolio" className="text-xs text-indigo-600 font-medium hover:underline">Manage →</Link>
          </div>
          {!portfolio || (portfolio.projects?.length === 0 && portfolio.certifications?.length === 0) ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📂</div>
              <p className="text-gray-500 text-sm">Start building your digital portfolio</p>
              <Link to="/academician/portfolio" className="mt-2 text-indigo-600 text-sm font-medium hover:underline inline-block">Add projects →</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {portfolio.projects?.slice(0, 2).map((p) => (
                <div key={p._id} className="p-3 rounded-xl border border-gray-100">
                  <p className="font-medium text-gray-800 text-sm">💻 {p.title}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {p.techStack?.slice(0, 3).map((t) => (
                      <span key={t} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
              {portfolio.certifications?.slice(0, 2).map((c) => (
                <div key={c._id} className="p-3 rounded-xl border border-gray-100">
                  <p className="font-medium text-gray-800 text-sm">🏅 {c.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{c.issuer}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FDP Info banner */}
      <div className="rounded-2xl p-6 border border-indigo-100" style={{ background: 'linear-gradient(135deg, #f0f0ff 0%, #f8f4ff 100%)' }}>
        <div className="flex items-start gap-4">
          <div className="text-3xl">🎓</div>
          <div>
            <h3 className="font-bold text-gray-800">Faculty Development Programs (FDPs)</h3>
            <p className="text-sm text-gray-600 mt-1">Discover industrial training, FDPs, consultancy assignments, and collaborative research projects. Industry partners post these in the <strong>Research</strong> and <strong>Live Project</strong> categories.</p>
            <Link to="/academician/fdp" className="mt-3 inline-block text-sm text-indigo-600 font-medium hover:underline">Browse FDP opportunities →</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicianDashboard;
