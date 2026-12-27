import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const rolePaths = {
  student: '/student/dashboard',
  academician: '/academician/dashboard',
  industry: '/industry/dashboard',
  admin: '/admin/dashboard',
};

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [role, setRole] = useState('auto');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const bodyRole = role === 'auto' ? undefined : role;
      const user = await login(form.email, form.password, bodyRole);
      navigate(rolePaths[user.role] || '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    const demos = {
      student: { email: 'student@demo.com', password: 'demo1234' },
      industry: { email: 'industry@demo.com', password: 'demo1234' },
      admin: { email: 'admin@demo.com', password: 'demo1234' },
      academician: { email: 'faculty@demo.com', password: 'demo1234' },
    };
    setForm(demos[role]);
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 text-white">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-4xl mb-6 mx-auto backdrop-blur-sm">🎓</div>
          <h1 className="text-4xl font-bold mb-4">Skill Bridge</h1>
          <p className="text-xl text-white/80 mb-8">An Intelligent Academia–Industry Collaboration and Career Development Platform</p>
          <div className="grid grid-cols-2 gap-4 text-left">
            {[
              { icon: '🎯', title: 'Skill Assessment', desc: 'Evaluate your technical & soft skills' },
              { icon: '💼', title: 'Internships', desc: 'Find the right opportunity for you' },
              { icon: '📂', title: 'Digital Portfolio', desc: 'Showcase your achievements' },
              { icon: '📊', title: 'Analytics', desc: 'Data-driven career insights' },
            ].map((f) => (
              <div key={f.title} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl mb-2">{f.icon}</div>
                <div className="font-semibold text-sm">{f.title}</div>
                <div className="text-white/70 text-xs mt-1">{f.desc}</div>
              </div>
            ))}
          </div>
          <p className="text-white/60 text-sm mt-6">
            Panipat Institute of Engineering & Technology<br />
            B.Tech CSE (AI & ML) — 2024–25
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
          {/* Mobile brand */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>SB</div>
            <h2 className="text-2xl font-bold text-gray-800">Welcome back!</h2>
            <p className="text-gray-500 text-sm mt-1">Sign in to your Skill Bridge account</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email / Username</label>
              <input type="text" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                required placeholder="Type anything — e.g. john123"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 text-sm transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                required placeholder="Any password works"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 text-sm transition-all" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Login As</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 text-sm bg-white transition-all">
                <option value="auto">Auto-detect from email (default: Student)</option>
                <option value="student">Student</option>
                <option value="academician">Academician / Faculty</option>
                <option value="industry">Industry Partner</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all shadow-lg hover:shadow-xl disabled:opacity-70"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-6">
            <p className="text-xs text-gray-400 text-center mb-3">— Quick Demo Login —</p>
            <div className="grid grid-cols-2 gap-2">
              {['student', 'academician', 'industry', 'admin'].map((role) => (
                <button key={role} onClick={() => fillDemo(role)}
                  className="py-2 px-3 text-xs font-medium rounded-lg bg-gray-50 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors capitalize border border-gray-200">
                  {role === 'academician' ? 'Faculty' : role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-indigo-600 font-semibold hover:text-indigo-700">Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
