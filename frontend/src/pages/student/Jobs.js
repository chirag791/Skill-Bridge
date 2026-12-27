import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';

const typeColors = {
  internship: 'bg-blue-100 text-blue-700',
  placement: 'bg-green-100 text-green-700',
  apprenticeship: 'bg-orange-100 text-orange-700',
  live_project: 'bg-purple-100 text-purple-700',
  research: 'bg-cyan-100 text-cyan-700',
};

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', type: '', location: '', mode: '' });
  const [selectedJob, setSelectedJob] = useState(null);
  const [applyModal, setApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.type) params.append('type', filters.type);
      if (filters.location) params.append('location', filters.location);
      if (filters.mode) params.append('mode', filters.mode);
      const { data } = await api.get(`/jobs?${params.toString()}`);
      setJobs(data.data || []);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchJobs(); }, [filters]);

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleApply = async () => {
    if (!selectedJob) return;
    setApplying(true);
    try {
      await api.post('/applications', { jobId: selectedJob._id, coverLetter });
      showToast('Application submitted successfully! 🎉', 'success');
      setApplyModal(false);
      setCoverLetter('');
      setSelectedJob(null);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to apply', 'error');
    } finally {
      setApplying(false);
    }
  };

  const daysLeft = (deadline) => {
    const d = new Date(deadline).getTime() - Date.now();
    return Math.max(0, Math.ceil(d / 86400000));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">💼 Jobs & Internships</h1>
          <p className="text-sm text-gray-500 mt-1">Find opportunities matched to your skills</p>
        </div>
        <span className="text-sm text-gray-400">{jobs.length} opportunities found</span>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input type="text" placeholder="🔍 Search title, company..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">All Types</option>
          <option value="internship">Internship</option>
          <option value="placement">Placement</option>
          <option value="apprenticeship">Apprenticeship</option>
          <option value="live_project">Live Project</option>
          <option value="research">Research</option>
        </select>
        <select value={filters.mode} onChange={(e) => setFilters({ ...filters, mode: e.target.value })}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">All Modes</option>
          <option value="remote">Remote</option>
          <option value="onsite">On-site</option>
          <option value="hybrid">Hybrid</option>
        </select>
        <input type="text" placeholder="📍 Location"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
      </div>

      {/* Jobs list */}
      {loading ? (
        <LoadingSpinner fullPage={false} />
      ) : jobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-gray-500 font-medium">No opportunities found</p>
          <p className="text-gray-400 text-sm mt-1">Try changing your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <div key={job._id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:border-indigo-200 hover:shadow-md transition-all cursor-pointer"
              onClick={() => setSelectedJob(job)}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-11 h-11 bg-indigo-50 rounded-xl flex items-center justify-center text-2xl">🏢</div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColors[job.type] || 'bg-gray-100 text-gray-600'}`}>
                  {job.type?.replace('_', ' ')}
                </span>
              </div>
              <h3 className="font-bold text-gray-800">{job.title}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{job.company || job.postedBy?.companyName || 'Company'}</p>

              <div className="flex flex-wrap gap-2 mt-3 text-xs text-gray-500">
                <span className="flex items-center gap-1">📍 {job.location}</span>
                {job.stipend && <span className="flex items-center gap-1">💰 ₹{job.stipend}{job.type === 'placement' ? ' LPA' : '/mo'}</span>}
                <span className="flex items-center gap-1">💻 {job.mode}</span>
              </div>

              {job.skills?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {job.skills.slice(0, 4).map((s) => (
                    <span key={s} className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-md border border-gray-100">{s}</span>
                  ))}
                  {job.skills.length > 4 && <span className="text-xs text-gray-400 self-center">+{job.skills.length - 4}</span>}
                </div>
              )}

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
                {job.applicationDeadline && (
                  <span className={`text-xs font-medium ${daysLeft(job.applicationDeadline) <= 3 ? 'text-red-500' : 'text-gray-400'}`}>
                    {daysLeft(job.applicationDeadline) > 0 ? `${daysLeft(job.applicationDeadline)} days left` : 'Closed'}
                  </span>
                )}
                <button onClick={(e) => { e.stopPropagation(); setSelectedJob(job); setApplyModal(true); }}
                  className="text-xs font-semibold text-white px-3 py-1.5 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Job Detail Modal */}
      <Modal isOpen={!!selectedJob && !applyModal} onClose={() => setSelectedJob(null)} title={selectedJob?.title} size="lg">
        {selectedJob && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-2xl">🏢</div>
              <div>
                <p className="font-bold text-gray-800">{selectedJob.company || selectedJob.postedBy?.companyName}</p>
                <p className="text-xs text-gray-500 capitalize">{selectedJob.type?.replace('_', ' ')} • {selectedJob.mode}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Stipend/Salary', value: selectedJob.stipend ? `₹${selectedJob.stipend}${selectedJob.type === 'placement' ? ' LPA' : '/mo'}` : '—' },
                { label: 'Duration', value: selectedJob.duration || '—' },
                { label: 'Location', value: selectedJob.location || '—' },
                { label: 'Deadline', value: selectedJob.applicationDeadline ? new Date(selectedJob.applicationDeadline).toLocaleDateString('en-IN') : '—' },
              ].map((d) => (
                <div key={d.label} className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-400">{d.label}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{d.value}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 text-sm mb-2">Description</h4>
              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{selectedJob.description}</p>
            </div>

            {selectedJob.skills?.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-800 text-sm mb-2">Required Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.skills.map((s) => (
                    <span key={s} className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-medium">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {selectedJob.eligibility && (
              <div className="bg-amber-50 rounded-xl p-4">
                <h4 className="font-semibold text-amber-800 text-sm mb-2">📋 Eligibility</h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  {selectedJob.eligibility.minCGPA && <li>• Minimum CGPA: {selectedJob.eligibility.minCGPA}</li>}
                  {selectedJob.eligibility.branches && <li>• Branches: {Array.isArray(selectedJob.eligibility.branches) ? selectedJob.eligibility.branches.join(', ') : selectedJob.eligibility.branches}</li>}
                  {selectedJob.eligibility.semester && <li>• Semester: {selectedJob.eligibility.semester}</li>}
                </ul>
              </div>
            )}

            <button onClick={() => setApplyModal(true)}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm shadow-lg"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              Apply for this Position
            </button>
          </div>
        )}
      </Modal>

      {/* Apply Modal */}
      <Modal isOpen={applyModal} onClose={() => { setApplyModal(false); }} title={`Apply: ${selectedJob?.title || ''}`}>
        <div className="space-y-4">
          <div className="bg-indigo-50 rounded-xl p-4 text-sm text-indigo-700">
            📝 Add a brief cover letter explaining why you're a great fit for this role.
          </div>
          <textarea value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)}
            rows={6} placeholder="Dear Hiring Team, I am interested in this position because..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
          <div className="flex gap-3">
            <button onClick={() => { setApplyModal(false); }} disabled={applying}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50">Cancel</button>
            <button onClick={handleApply} disabled={applying}
              className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow-lg disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              {applying ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white shadow-2xl ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Jobs;
