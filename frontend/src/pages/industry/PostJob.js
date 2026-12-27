import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

const steps = [
  { num: 1, label: 'Basic Info' },
  { num: 2, label: 'Requirements' },
  { num: 3, label: 'Schedule' },
];

const PostJob = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const [form, setForm] = useState({
    title: '', type: 'internship', description: '', company: user?.companyName || '',
    skills: '', stipend: '', duration: '', location: '', mode: 'onsite',
    minCGPA: '', branches: '', applicationDeadline: '', startDate: '',
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        type: form.type,
        description: form.description,
        company: form.company,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        stipend: form.stipend ? Number(form.stipend) : undefined,
        duration: form.duration,
        location: form.location,
        mode: form.mode,
        eligibility: {
          minCGPA: form.minCGPA ? Number(form.minCGPA) : undefined,
          branches: form.branches ? form.branches.split(',').map((b) => b.trim()).filter(Boolean) : undefined,
        },
        applicationDeadline: form.applicationDeadline || undefined,
        startDate: form.startDate || undefined,
      };
      await api.post('/jobs', payload);
      showToast('Opportunity posted successfully! 🎉');
      setTimeout(() => navigate('/industry/my-postings'), 1500);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to post job', 'error');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step === 1 && (!form.title || !form.type || !form.description)) {
      showToast('Please fill in all required fields', 'error'); return;
    }
    setStep((s) => s + 1);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">➕ Post Opportunity</h1>
        <p className="text-sm text-gray-500 mt-1">Share internship, placement, or project opportunities with students</p>
      </div>

      {/* Step indicator */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          {steps.map((s, idx) => (
            <React.Fragment key={s.num}>
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  step >= s.num
                    ? 'text-white shadow-lg'
                    : 'bg-gray-100 text-gray-400'
                }`}
                  style={step >= s.num ? { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' } : {}}>
                  {step > s.num ? '✓' : s.num}
                </div>
                <span className={`text-xs mt-1.5 font-medium ${step >= s.num ? 'text-indigo-600' : 'text-gray-400'}`}>{s.label}</span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-3 rounded-full transition-all ${step > s.num ? 'bg-indigo-500' : 'bg-gray-100'}`}></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Job/Opportunity Title *</label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. React Developer Intern"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Type *</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
                <option value="internship">Internship</option>
                <option value="placement">Placement</option>
                <option value="apprenticeship">Apprenticeship</option>
                <option value="live_project">Live Project</option>
                <option value="research">Research</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company Name *</label>
              <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Your company name"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description *</label>
              <textarea rows={6} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the role, responsibilities, what students will learn..."
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Required Skills (comma-separated)</label>
              <input type="text" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })}
                placeholder="React, JavaScript, Node.js, MongoDB"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {form.type === 'placement' ? 'Salary (LPA)' : 'Stipend (₹/month)'}
                </label>
                <input type="number" value={form.stipend} onChange={(e) => setForm({ ...form, stipend: e.target.value })}
                  placeholder="e.g. 15000"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Duration</label>
                <input type="text" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  placeholder="e.g. 3 months"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
                <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="New Delhi, India"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Work Mode</label>
                <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
                  <option value="onsite">On-site</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
            </div>
            <div className="bg-amber-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-amber-800 mb-3">Eligibility Criteria (Optional)</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Minimum CGPA</label>
                  <input type="number" step="0.1" min="0" max="10" value={form.minCGPA}
                    onChange={(e) => setForm({ ...form, minCGPA: e.target.value })}
                    placeholder="7.5"
                    className="w-full border border-amber-200 bg-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Eligible Branches</label>
                  <input type="text" value={form.branches}
                    onChange={(e) => setForm({ ...form, branches: e.target.value })}
                    placeholder="CSE, IT, ECE"
                    className="w-full border border-amber-200 bg-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Application Deadline</label>
                <input type="date" value={form.applicationDeadline}
                  onChange={(e) => setForm({ ...form, applicationDeadline: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Date</label>
                <input type="date" value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
            </div>

            {/* Summary */}
            <div className="bg-indigo-50 rounded-xl p-4 space-y-2">
              <p className="text-sm font-bold text-indigo-800 mb-3">📋 Summary</p>
              {[
                ['Title', form.title],
                ['Company', form.company],
                ['Type', form.type?.replace('_', ' ')],
                ['Location', form.location],
                ['Mode', form.mode],
                ['Stipend', form.stipend ? `₹${form.stipend}${form.type === 'placement' ? ' LPA' : '/mo'}` : '—'],
                ['Duration', form.duration || '—'],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between text-xs">
                  <span className="text-indigo-600 font-medium">{label}:</span>
                  <span className="text-indigo-800 font-semibold capitalize">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
          {step > 1 && (
            <button onClick={() => setStep((s) => s - 1)}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50">
              ← Back
            </button>
          )}
          {step < 3 ? (
            <button onClick={nextStep}
              className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              Next →
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={loading}
              className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' }}>
              {loading ? 'Posting...' : '✓ Post Opportunity'}
            </button>
          )}
        </div>
      </div>

      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white shadow-2xl ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-500'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default PostJob;
