import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const params = search ? `?search=${encodeURIComponent(search)}` : '';
        const { data } = await api.get(`/jobs${params}`);
        setJobs(data.data || []);
      } catch { setJobs([]); } finally { setLoading(false); }
    };
    const delay = setTimeout(fetchJobs, 400);
    return () => clearTimeout(delay);
  }, [search]);

  const typeColors = {
    internship: 'bg-blue-100 text-blue-700',
    placement: 'bg-green-100 text-green-700',
    apprenticeship: 'bg-orange-100 text-orange-700',
    live_project: 'bg-purple-100 text-purple-700',
    research: 'bg-cyan-100 text-cyan-700',
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">💼 All Job Postings</h1>
        <p className="text-sm text-gray-500 mt-1">{jobs.length} total opportunities on the platform</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <input type="text" placeholder="🔍 Search by title or company..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
      </div>

      {loading ? <LoadingSpinner fullPage={false} /> : jobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-3">💼</div>
          <p className="text-gray-500 font-medium">No job postings found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Title', 'Company', 'Type', 'Location', 'Posted By', 'Deadline', 'Status'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {jobs.map((job) => (
                  <tr key={job._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-800">{job.title}</td>
                    <td className="px-4 py-3 text-gray-600">{job.company || job.postedBy?.companyName || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColors[job.type] || 'bg-gray-100 text-gray-600'}`}>
                        {job.type?.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{job.location || '—'}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{job.postedBy?.name || '—'}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">
                      {job.applicationDeadline ? new Date(job.applicationDeadline).toLocaleDateString('en-IN') : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${job.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminJobs;
