import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const FDPPrograms = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/jobs?type=live_project');
        setJobs(data.data || []);
      } catch { setJobs([]); } finally { setLoading(false); }
    };
    fetchJobs();
  }, []);

  if (loading) return <LoadingSpinner fullPage={false} />;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">🎓 FDP Programs</h1>
        <p className="text-sm text-gray-500 mt-1">Faculty Development Programs, workshops and training opportunities</p>
      </div>

      <div className="rounded-2xl p-5 border border-blue-100 bg-blue-50">
        <div className="flex items-start gap-3">
          <span className="text-2xl">ℹ️</span>
          <div>
            <p className="text-sm font-semibold text-blue-800">About FDP Programs</p>
            <p className="text-xs text-blue-600 mt-1">Faculty Development Programs are posted by industry partners in the Live Project and Research categories. Contact your Training & Placement cell for institution-specific FDPs.</p>
          </div>
        </div>
      </div>

      {jobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-3">🎓</div>
          <p className="text-gray-500 font-medium">No FDP programs listed currently</p>
          <p className="text-gray-400 text-sm mt-1">Check back later or contact your placement cell</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <div key={job._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center text-2xl mb-3">🎓</div>
              <h3 className="font-bold text-gray-800">{job.title}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{job.company || job.postedBy?.companyName}</p>
              <p className="text-sm text-gray-600 mt-3 line-clamp-3">{job.description}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
                <span>📍 {job.location}</span>
                <span>💻 {job.mode}</span>
                {job.duration && <span>⏱ {job.duration}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FDPPrograms;
