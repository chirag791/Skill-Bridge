import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';

const statusConfig = {
  applied: { label: 'Applied', color: 'bg-blue-100 text-blue-700', icon: '📤' },
  shortlisted: { label: 'Shortlisted', color: 'bg-yellow-100 text-yellow-700', icon: '⭐' },
  interview_scheduled: { label: 'Interview Scheduled', color: 'bg-purple-100 text-purple-700', icon: '📅' },
  selected: { label: 'Selected! 🎉', color: 'bg-green-100 text-green-700', icon: '✅' },
  rejected: { label: 'Not Selected', color: 'bg-red-100 text-red-700', icon: '❌' },
};

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedApp, setSelectedApp] = useState(null);
  const [toast, setToast] = useState(null);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const params = filterStatus ? `?status=${filterStatus}` : '';
      const { data } = await api.get(`/applications/my${params}`);
      setApplications(data.data || []);
    } catch {
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchApplications(); }, [filterStatus]);

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const withdraw = async (appId) => {
    if (!window.confirm('Withdraw this application?')) return;
    try {
      await api.delete(`/applications/${appId}`);
      showToast('Application withdrawn', 'info');
      fetchApplications();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to withdraw', 'error');
    }
  };

  const countByStatus = (status) => applications.filter((a) => a.status === status).length;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">📋 My Applications</h1>
        <p className="text-sm text-gray-500 mt-1">Track all your internship and job applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Total', count: applications.length, color: 'bg-gray-50', textColor: 'text-gray-700' },
          { label: 'Applied', count: countByStatus('applied'), color: 'bg-blue-50', textColor: 'text-blue-700' },
          { label: 'Shortlisted', count: countByStatus('shortlisted'), color: 'bg-yellow-50', textColor: 'text-yellow-700' },
          { label: 'Interview', count: countByStatus('interview_scheduled'), color: 'bg-purple-50', textColor: 'text-purple-700' },
          { label: 'Selected', count: countByStatus('selected'), color: 'bg-green-50', textColor: 'text-green-700' },
        ].map((s) => (
          <div key={s.label} className={`${s.color} rounded-xl p-4 text-center border border-white`}>
            <div className={`text-2xl font-bold ${s.textColor}`}>{s.count}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-wrap gap-2">
        {['', 'applied', 'shortlisted', 'interview_scheduled', 'selected', 'rejected'].map((s) => (
          <button key={s} onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              filterStatus === s ? 'bg-indigo-500 text-white shadow' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}>
            {s ? statusConfig[s]?.label : 'All'}
          </button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <LoadingSpinner fullPage={false} />
      ) : applications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-3">📭</div>
          <p className="text-gray-500 font-medium">No applications found</p>
          <p className="text-gray-400 text-sm mt-1">
            {filterStatus ? `No ${statusConfig[filterStatus]?.label} applications` : 'Go browse jobs and start applying!'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Job Title', 'Company', 'Type', 'Applied On', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {applications.map((app) => {
                  const cfg = statusConfig[app.status] || {};
                  return (
                    <tr key={app._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-800">{app.jobId?.title || 'N/A'}</td>
                      <td className="px-4 py-3 text-gray-600">{app.jobId?.company || app.jobId?.postedBy?.companyName || '—'}</td>
                      <td className="px-4 py-3">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full capitalize">
                          {app.jobId?.type?.replace('_', ' ') || '—'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">
                        {new Date(app.appliedAt || app.createdAt).toLocaleDateString('en-IN')}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${cfg.color}`}>
                          {cfg.icon} {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => setSelectedApp(app)}
                            className="text-xs text-indigo-600 font-medium hover:underline">View</button>
                          {['applied', 'shortlisted'].includes(app.status) && (
                            <button onClick={() => withdraw(app._id)}
                              className="text-xs text-red-500 font-medium hover:underline">Withdraw</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      <Modal isOpen={!!selectedApp} onClose={() => setSelectedApp(null)} title="Application Details" size="md">
        {selectedApp && (
          <div className="space-y-4">
            <div className="bg-indigo-50 rounded-xl p-4">
              <h3 className="font-bold text-gray-800">{selectedApp.jobId?.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{selectedApp.jobId?.company || selectedApp.jobId?.postedBy?.companyName}</p>
              <span className={`inline-block mt-2 text-xs px-2.5 py-1 rounded-full font-medium ${statusConfig[selectedApp.status]?.color}`}>
                {statusConfig[selectedApp.status]?.icon} {statusConfig[selectedApp.status]?.label}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400">Applied On</p>
                <p className="font-medium mt-0.5">{new Date(selectedApp.appliedAt || selectedApp.createdAt).toLocaleDateString('en-IN')}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400">Last Updated</p>
                <p className="font-medium mt-0.5">{new Date(selectedApp.updatedAt || selectedApp.createdAt).toLocaleDateString('en-IN')}</p>
              </div>
            </div>

            {selectedApp.status === 'interview_scheduled' && (
              <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                <p className="font-semibold text-purple-800 text-sm mb-2">📅 Interview Scheduled</p>
                {selectedApp.interviewDate && <p className="text-sm text-purple-700">Date: {new Date(selectedApp.interviewDate).toLocaleString('en-IN')}</p>}
                {selectedApp.interviewMode && <p className="text-sm text-purple-700 mt-1">Mode: {selectedApp.interviewMode}</p>}
                {selectedApp.interviewLink && (
                  <a href={selectedApp.interviewLink} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-blue-600 font-medium mt-2 block hover:underline">
                    🔗 Join Interview
                  </a>
                )}
              </div>
            )}

            {selectedApp.feedback && (
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 font-medium mb-1">Recruiter Feedback</p>
                <p className="text-sm text-gray-700">{selectedApp.feedback}</p>
              </div>
            )}

            {selectedApp.coverLetter && (
              <div>
                <p className="text-xs text-gray-500 font-semibold mb-2">Cover Letter</p>
                <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-4 leading-relaxed">{selectedApp.coverLetter}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white shadow-2xl ${toast.type === 'success' ? 'bg-green-500' : toast.type === 'info' ? 'bg-blue-500' : 'bg-red-500'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Applications;
