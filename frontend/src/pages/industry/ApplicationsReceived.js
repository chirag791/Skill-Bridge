import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';

const statusConfig = {
  applied: { label: 'Applied', color: 'bg-blue-100 text-blue-700' },
  shortlisted: { label: 'Shortlisted', color: 'bg-yellow-100 text-yellow-700' },
  interview_scheduled: { label: 'Interview', color: 'bg-purple-100 text-purple-700' },
  selected: { label: 'Selected', color: 'bg-green-100 text-green-700' },
  rejected: { label: 'Rejected', color: 'bg-red-100 text-red-700' },
};

const ApplicationsReceived = () => {
  const [myJobs, setMyJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updateModal, setUpdateModal] = useState(null);
  const [updateForm, setUpdateForm] = useState({ status: '', feedback: '', interviewDate: '', interviewMode: 'online', interviewLink: '' });
  const [updating, setUpdating] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await api.get('/jobs/my/posted');
        const jobs = data.data || [];
        setMyJobs(jobs);
        if (jobs.length > 0) { setSelectedJobId(jobs[0]._id); }
      } catch {}
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    if (!selectedJobId) return;
    const fetchApps = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/applications/job/${selectedJobId}`);
        setApplications(data.data || []);
      } catch { setApplications([]); }
      finally { setLoading(false); }
    };
    fetchApps();
  }, [selectedJobId]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openUpdate = (app) => {
    setUpdateModal(app);
    setUpdateForm({ status: app.status, feedback: app.feedback || '', interviewDate: app.interviewDate ? app.interviewDate.substring(0, 16) : '', interviewMode: app.interviewMode || 'online', interviewLink: app.interviewLink || '' });
  };

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      await api.put(`/applications/${updateModal._id}/status`, updateForm);
      showToast('Application status updated!');
      setUpdateModal(null);
      setApplications((prev) => prev.map((a) => a._id === updateModal._id ? { ...a, ...updateForm } : a));
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update', 'error');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">👥 Applications Received</h1>
        <p className="text-sm text-gray-500 mt-1">Review and manage applications for your postings</p>
      </div>

      {/* Job filter */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Select Job Posting</label>
        <select value={selectedJobId} onChange={(e) => setSelectedJobId(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
          {myJobs.map((job) => (
            <option key={job._id} value={job._id}>{job.title} ({job.company})</option>
          ))}
        </select>
      </div>

      {/* Stats for selected job */}
      {applications.length > 0 && (
        <div className="grid grid-cols-5 gap-3">
          {Object.entries(statusConfig).map(([key, cfg]) => (
            <div key={key} className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100">
              <div className="text-xl font-bold text-gray-800">{applications.filter((a) => a.status === key).length}</div>
              <div className="text-xs text-gray-500 mt-0.5">{cfg.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      {loading ? (
        <LoadingSpinner fullPage={false} />
      ) : applications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-3">📭</div>
          <p className="text-gray-500 font-medium">No applications received yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Student', 'Roll No.', 'Institution', 'CGPA', 'Applied On', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {applications.map((app) => {
                  const st = app.applicantId;
                  const cfg = statusConfig[app.status] || {};
                  return (
                    <tr key={app._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                            {st?.name?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{st?.name || 'Student'}</p>
                            <p className="text-xs text-gray-400">{st?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{st?.rollNumber || '—'}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{st?.institution || '—'}</td>
                      <td className="px-4 py-3">
                        {st?.cgpa ? (
                          <span className={`text-xs font-semibold ${st.cgpa >= 7.5 ? 'text-green-600' : st.cgpa >= 6 ? 'text-yellow-600' : 'text-red-500'}`}>
                            {st.cgpa}
                          </span>
                        ) : '—'}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">
                        {new Date(app.appliedAt || app.createdAt).toLocaleDateString('en-IN')}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${cfg.color}`}>{cfg.label}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => openUpdate(app)}
                          className="text-xs text-indigo-600 font-medium hover:underline">Update Status</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Update Modal */}
      <Modal isOpen={!!updateModal} onClose={() => setUpdateModal(null)} title="Update Application Status">
        {updateModal && (
          <div className="space-y-4">
            <div className="bg-indigo-50 rounded-xl p-3 text-sm">
              <p className="font-medium text-gray-800">{updateModal.applicantId?.name}</p>
              <p className="text-xs text-gray-500">{updateModal.applicantId?.email}</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">New Status</label>
              <select value={updateForm.status} onChange={(e) => setUpdateForm({ ...updateForm, status: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
                {Object.entries(statusConfig).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>

            {updateForm.status === 'interview_scheduled' && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Interview Date & Time</label>
                  <input type="datetime-local" value={updateForm.interviewDate}
                    onChange={(e) => setUpdateForm({ ...updateForm, interviewDate: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mode</label>
                    <select value={updateForm.interviewMode} onChange={(e) => setUpdateForm({ ...updateForm, interviewMode: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
                      <option value="online">Online</option>
                      <option value="offline">Offline</option>
                      <option value="phone">Phone</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Meeting Link</label>
                    <input type="url" value={updateForm.interviewLink}
                      onChange={(e) => setUpdateForm({ ...updateForm, interviewLink: e.target.value })}
                      placeholder="https://meet.google.com/..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Feedback (optional)</label>
              <textarea rows={3} value={updateForm.feedback}
                onChange={(e) => setUpdateForm({ ...updateForm, feedback: e.target.value })}
                placeholder="Feedback for the candidate..."
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
            </div>

            <div className="flex gap-3">
              <button onClick={() => setUpdateModal(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium">Cancel</button>
              <button onClick={handleUpdate} disabled={updating}
                className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white shadow-2xl ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-500'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default ApplicationsReceived;
