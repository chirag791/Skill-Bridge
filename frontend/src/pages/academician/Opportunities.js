import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const Opportunities = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/jobs?type=research');
        setJobs(data.data || []);
      } catch { setJobs([]); } finally { setLoading(false); }
    };
    fetchJobs();
  }, []);

  if (loading) return <LoadingSpinner fullPage={false} />;

  const filtered = search
    ? jobs.filter((j) =>
        j.title?.toLowerCase().includes(search.toLowerCase()) ||
        j.company?.toLowerCase().includes(search.toLowerCase()))
    : jobs;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">🔍 Opportunities</h1>
        <p className="text-sm text-gray-500 mt-1">Industrial training, consultancy & research collaborations</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <input type="text" placeholder="🔍 Search opportunities..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-gray-500 font-medium">No opportunities found</p>
          <p className="text-gray-400 text-sm mt-1">New opportunities will appear here when industry partners post them</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((job) => (
            <div key={job._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:border-indigo-200 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="w-11 h-11 bg-cyan-50 rounded-xl flex items-center justify-center text-2xl">🔬</div>
                <span className="text-xs bg-cyan-100 text-cyan-700 px-2.5 py-1 rounded-full font-medium capitalize">
                  {job.type?.replace('_', ' ')}
                </span>
              </div>
              <h3 className="font-bold text-gray-800">{job.title}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{job.company || job.postedBy?.companyName}</p>
              <p className="text-sm text-gray-600 mt-3 line-clamp-3 leading-relaxed">{job.description}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
                <span>📍 {job.location}</span>
                <span>💻 {job.mode}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Opportunities;
