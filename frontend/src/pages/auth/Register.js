import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const rolePaths = {
  student: '/student/dashboard',
  academician: '/academician/dashboard',
  industry: '/industry/dashboard',
  admin: '/admin/dashboard',
};

const Register = () => {
  const [role, setRole] = useState('student');
  const [form, setForm] = useState({ name: '', email: '', password: '', institution: '', department: '', phone: '' });
  const [extraFields, setExtraFields] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = { ...form, ...extraFields, role };
      const user = await register(payload);
      navigate(rolePaths[user.role] || '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const roleConfig = {
    student: {
      icon: '🎓', label: 'Student',
      extraFields: [
        { key: 'rollNumber', label: 'Roll Number', type: 'text', placeholder: '28240690' },
        { key: 'semester', label: 'Semester', type: 'number', placeholder: '5' },
        { key: 'cgpa', label: 'CGPA', type: 'number', placeholder: '8.5', step: '0.1', min: '0', max: '10' },
      ],
    },
    academician: {
      icon: '👨‍🏫', label: 'Academician / Faculty',
      extraFields: [
        { key: 'designation', label: 'Designation', type: 'text', placeholder: 'Asst. Professor' },
      ],
    },
    industry: {
      icon: '🏢', label: 'Industry Partner',
      extraFields: [
        { key: 'companyName', label: 'Company Name', type: 'text', placeholder: 'Tech Corp Ltd.' },
        { key: 'companyWebsite', label: 'Company Website', type: 'url', placeholder: 'https://company.com' },
        { key: 'designation', label: 'Your Designation', type: 'text', placeholder: 'HR Manager' },
      ],
    },
    admin: {
      icon: '⚙️', label: 'Institution Admin',
      extraFields: [],
    },
  };

  const currentConfig = roleConfig[role];

  return (
    <div className="min-h-screen flex items-center justify-center p-6"
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg">
        {/* Header */}
        <div className="text-center pt-8 pb-6 px-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>SB</div>
          <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
          <p className="text-gray-500 text-sm mt-1">Join Skill Bridge as...</p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-4 gap-2 px-8 mb-6">
          {Object.entries(roleConfig).map(([r, cfg]) => (
            <button key={r} onClick={() => { setRole(r); setExtraFields({}); }}
              className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all text-xs font-medium ${
                role === r
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}>
              <span className="text-2xl mb-1">{cfg.icon}</span>
              <span className="text-center leading-tight">{r === 'academician' ? 'Faculty' : r.charAt(0).toUpperCase() + r.slice(1)}</span>
            </button>
          ))}
        </div>

        {error && (
          <div className="mx-8 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                required placeholder="Your full name"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email / Username *</label>
              <input type="text" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                required placeholder="Any value works — e.g. john123"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password *</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                required placeholder="Any password"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Institution *</label>
              <input type="text" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })}
                required placeholder="College / University name"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Department</label>
              <input type="text" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
                placeholder="e.g. CSE AI & ML"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 text-sm" />
            </div>

            {/* Role-specific fields */}
            {currentConfig.extraFields.map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{field.label}</label>
                <input
                  type={field.type}
                  value={extraFields[field.key] || ''}
                  onChange={(e) => setExtraFields({ ...extraFields, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  step={field.step}
                  min={field.min}
                  max={field.max}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 text-sm"
                />
              </div>
            ))}
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all shadow-lg hover:shadow-xl disabled:opacity-70 mt-2"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                Creating account...
              </span>
            ) : `Create ${currentConfig.label} Account`}
          </button>

          <p className="text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 font-semibold hover:text-indigo-700">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
