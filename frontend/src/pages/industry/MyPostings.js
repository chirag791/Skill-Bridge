import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';

const MyPostings = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editJob, setEditJob] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/jobs/my/posted');
      setJobs(data.data || []);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const toggleStatus = async (job) => {
    try {
      const newStatus = job.status === 'active' ? 'closed' : 'active';
      await api.put(`/jobs/${job._id}`, { status: newStatus });
      setJobs((prev) => prev.map((j) => j._id === job._id ? { ...j, status: newStatus } : j));
      showToast(`Job ${newStatus === 'active' ? 'activated' : 'closed'}`);
    } catch { showToast('Failed to update status', 'error'); }
  };

  const deleteJob = async (id) => {
    if (!window.confirm('Delete this posting? This action cannot be undone.')) return;
    try {
      await api.delete(`/jobs/${id}`);
      setJobs((prev) => prev.filter((j) => j._id !== id));
      showToast('Posting deleted');
    } catch { showToast('Failed to delete', 'error'); }
  };

  const openEdit = (job) => {
    setEditJob(job);
    setEditForm({
      title: job.title,
      description: job.description,
      skills: Array.isArray(job.skills) ? job.skills.join(', ') : '',
      stipend: job.stipend || '',
      location: job.location || '',
      mode: job.mode || 'onsite',
      applicationDeadline: job.applicationDeadline ? job.applicationDeadline.substring(0, 10) : '',
    });
  };

  const saveEdit = async () => {
    setSaving(true);
    try {
      const payload = {
        ...editForm,
        skills: editForm.skills.split(',').map((s) => s.trim()).filter(Boolean),
        stipend: editForm.stipend ? Number(editForm.stipend) : undefined,
      };
      await api.put(`/jobs/${editJob._id}`, payload);
      showToast('Posting updated!');
      setEditJob(null);
      fetchJobs();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update', 'error');
    } finally {
      setSaving(false);
    }
  };

  const typeColors = {
    internship: 'bg-blue-100 text-blue-700',
    placement: 'bg-green-100 text-green-700',
    apprenticeship: 'bg-orange-100 text-orange-700',
    live_project: 'bg-purple-100 text-purple-700',
    research: 'bg-cyan-100 text-cyan-700',
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📌 My Postings</h1>
          <p className="text-sm text-gray-500 mt-1">{jobs.length} total opportunities</p>
        </div>
        <Link to="/industry/post-job"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold shadow"
          style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
          ➕ Post New
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner fullPage={false} />
      ) : jobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center">
          <div className="text-5xl mb-3">📌</div>
          <p className="text-gray-500 font-medium">No postings yet</p>
          <Link to="/industry/post-job" className="mt-3 text-indigo-600 text-sm font-medium hover:underline inline-block">Post your first opportunity →</Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Title', 'Type', 'Location', 'Deadline', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {jobs.map((job) => (
                  <tr key={job._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-gray-800">{job.title}</div>
                      {job.stipend && <div className="text-xs text-gray-400 mt-0.5">₹{job.stipend}{job.type === 'placement' ? ' LPA' : '/mo'}</div>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColors[job.type] || 'bg-gray-100 text-gray-600'}`}>
                        {job.type?.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{job.location || '—'}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">
                      {job.applicationDeadline ? new Date(job.applicationDeadline).toLocaleDateString('en-IN') : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleStatus(job)}
                        className={`text-xs px-2.5 py-1 rounded-full font-medium cursor-pointer transition-all ${
                          job.status === 'active' ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}>
                        {job.status}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link to="/industry/applications"
                          className="text-xs text-blue-600 font-medium hover:underline">Applications</Link>
                        <button onClick={() => openEdit(job)}
                          className="text-xs text-indigo-600 font-medium hover:underline">Edit</button>
                        <button onClick={() => deleteJob(job._id)}
                          className="text-xs text-red-500 font-medium hover:underline">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      <Modal isOpen={!!editJob} onClose={() => setEditJob(null)} title="Edit Posting" size="lg">
        {editJob && (
          <div className="space-y-4">
            {[
              { key: 'title', label: 'Title', type: 'text' },
              { key: 'location', label: 'Location', type: 'text' },
              { key: 'stipend', label: 'Stipend/Salary', type: 'number' },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                <input type={f.type} value={editForm[f.key] || ''}
                  onChange={(e) => setEditForm({ ...editForm, [f.key]: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Required Skills (comma-separated)</label>
              <input type="text" value={editForm.skills || ''}
                onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Application Deadline</label>
              <input type="date" value={editForm.applicationDeadline || ''}
                onChange={(e) => setEditForm({ ...editForm, applicationDeadline: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
              <textarea rows={4} value={editForm.description || ''}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setEditJob(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium">Cancel</button>
              <button onClick={saveEdit} disabled={saving}
                className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                {saving ? 'Saving...' : 'Save Changes'}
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

export default MyPostings;
