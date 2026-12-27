import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';

const Portfolio = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('projects');
  const [modalType, setModalType] = useState(null); // 'project' | 'cert' | 'achievement' | 'editProject' | 'editCert'
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchPortfolio = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/portfolio/my');
      setPortfolio(data.data);
    } catch {
      setPortfolio({ projects: [], certifications: [], achievements: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPortfolio(); }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openAdd = (type) => { setForm({}); setEditItem(null); setModalType(type); };
  const openEdit = (type, item) => { setForm({ ...item }); setEditItem(item); setModalType(`edit_${type}`); };

  const saveProject = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        techStack: typeof form.techStack === 'string' ? form.techStack.split(',').map(s => s.trim()).filter(Boolean) : form.techStack,
      };
      if (editItem) {
        await api.put(`/portfolio/project/${editItem._id}`, payload);
        showToast('Project updated!');
      } else {
        await api.post('/portfolio/project', payload);
        showToast('Project added!');
      }
      setModalType(null);
      fetchPortfolio();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  const saveCert = async () => {
    setSaving(true);
    try {
      if (editItem) {
        await api.put(`/portfolio/certification/${editItem._id}`, form);
        showToast('Certification updated!');
      } else {
        await api.post('/portfolio/certification', form);
        showToast('Certification added!');
      }
      setModalType(null);
      fetchPortfolio();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  const saveAchievement = async () => {
    setSaving(true);
    try {
      await api.post('/portfolio/achievement', form);
      showToast('Achievement added!');
      setModalType(null);
      fetchPortfolio();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await api.delete(`/portfolio/project/${id}`);
      showToast('Project deleted');
      fetchPortfolio();
    } catch { showToast('Failed to delete', 'error'); }
  };

  const deleteCert = async (id) => {
    if (!window.confirm('Delete this certification?')) return;
    try {
      await api.delete(`/portfolio/certification/${id}`);
      showToast('Certification deleted');
      fetchPortfolio();
    } catch { showToast('Failed to delete', 'error'); }
  };

  const copyShareLink = () => {
    const url = `${window.location.origin}/portfolio/${JSON.parse(localStorage.getItem('skillbridge_user'))?._id}`;
    navigator.clipboard.writeText(url);
    showToast('Portfolio link copied! 🔗');
  };

  if (loading) return <LoadingSpinner fullPage={false} />;

  const tabs = [
    { key: 'projects', label: `Projects (${portfolio?.projects?.length || 0})`, icon: '💻' },
    { key: 'certifications', label: `Certifications (${portfolio?.certifications?.length || 0})`, icon: '🏅' },
    { key: 'achievements', label: `Achievements (${portfolio?.achievements?.length || 0})`, icon: '🏆' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📂 My Digital Portfolio</h1>
          <p className="text-sm text-gray-500 mt-1">Showcase your projects, certifications & achievements</p>
        </div>
        <button onClick={copyShareLink}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-indigo-600 border border-indigo-200 text-sm font-medium hover:bg-indigo-50 transition-colors">
          🔗 Share Portfolio
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-1.5 flex gap-1">
        {tabs.map((tab) => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.key
                ? 'text-white shadow'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
            style={activeTab === tab.key ? { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' } : {}}>
            <span>{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div>
          <div className="flex justify-end mb-4">
            <button onClick={() => openAdd('project')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium shadow"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              ➕ Add Project
            </button>
          </div>
          {portfolio?.projects?.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center">
              <div className="text-5xl mb-3">💻</div>
              <p className="text-gray-500 font-medium">No projects yet</p>
              <button onClick={() => openAdd('project')} className="mt-3 text-indigo-600 text-sm font-medium hover:underline">Add your first project →</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolio.projects.map((p) => (
                <div key={p._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:border-indigo-200 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-gray-800">{p.title}</h3>
                    <div className="flex gap-2">
                      <button onClick={() => openEdit('project', p)} className="text-xs text-indigo-500 hover:underline">Edit</button>
                      <button onClick={() => deleteProject(p._id)} className="text-xs text-red-400 hover:underline">Delete</button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{p.description}</p>
                  {p.techStack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.techStack.map((t) => (
                        <span key={t} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md font-medium">{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-50">
                    {p.githubLink && (
                      <a href={p.githubLink} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1">
                        🐙 GitHub
                      </a>
                    )}
                    {p.liveLink && (
                      <a href={p.liveLink} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-indigo-600 hover:underline flex items-center gap-1">
                        🔗 Live Demo
                      </a>
                    )}
                    {p.startDate && (
                      <span className="text-xs text-gray-400 ml-auto">
                        {new Date(p.startDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                        {p.endDate && ` → ${new Date(p.endDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}`}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Certifications Tab */}
      {activeTab === 'certifications' && (
        <div>
          <div className="flex justify-end mb-4">
            <button onClick={() => openAdd('cert')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium shadow"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              ➕ Add Certification
            </button>
          </div>
          {portfolio?.certifications?.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center">
              <div className="text-5xl mb-3">🏅</div>
              <p className="text-gray-500 font-medium">No certifications yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolio.certifications.map((c) => (
                <div key={c._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center text-2xl">🏅</div>
                      <div>
                        <h3 className="font-bold text-gray-800">{c.name}</h3>
                        <p className="text-sm text-gray-500 mt-0.5">{c.issuer}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {c.issueDate && new Date(c.issueDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                          {c.expiryDate && ` — Expires ${new Date(c.expiryDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}`}
                        </p>
                        {c.credentialId && <p className="text-xs text-gray-400 mt-0.5">ID: {c.credentialId}</p>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => openEdit('cert', c)} className="text-xs text-indigo-500 hover:underline">Edit</button>
                      <button onClick={() => deleteCert(c._id)} className="text-xs text-red-400 hover:underline">Delete</button>
                    </div>
                  </div>
                  {c.credentialUrl && (
                    <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer"
                      className="mt-3 text-xs text-blue-600 hover:underline inline-block">🔗 View Credential</a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Achievements Tab */}
      {activeTab === 'achievements' && (
        <div>
          <div className="flex justify-end mb-4">
            <button onClick={() => openAdd('achievement')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium shadow"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              ➕ Add Achievement
            </button>
          </div>
          {portfolio?.achievements?.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center">
              <div className="text-5xl mb-3">🏆</div>
              <p className="text-gray-500 font-medium">No achievements yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {portfolio.achievements.map((a, idx) => (
                <div key={a._id || idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-4">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">🏆</div>
                  <div>
                    <h3 className="font-bold text-gray-800">{a.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{a.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      {a.category && <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">{a.category}</span>}
                      {a.date && <span className="text-xs text-gray-400">{new Date(a.date).toLocaleDateString('en-IN')}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Project Modal */}
      <Modal isOpen={modalType === 'project' || modalType === 'edit_project'} onClose={() => setModalType(null)}
        title={modalType === 'edit_project' ? 'Edit Project' : 'Add Project'} size="lg">
        <div className="space-y-4">
          {[
            { key: 'title', label: 'Project Title *', type: 'text', placeholder: 'My Awesome Project' },
            { key: 'githubLink', label: 'GitHub Link', type: 'url', placeholder: 'https://github.com/...' },
            { key: 'liveLink', label: 'Live Demo Link', type: 'url', placeholder: 'https://myproject.com' },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
              <input type={f.type} value={form[f.key] || ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                placeholder={f.placeholder}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
          ))}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tech Stack (comma-separated)</label>
            <input type="text" value={Array.isArray(form.techStack) ? form.techStack.join(', ') : (form.techStack || '')}
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
              placeholder="React, Node.js, MongoDB"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
            <textarea rows={4} value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe your project..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[{ key: 'startDate', label: 'Start Date' }, { key: 'endDate', label: 'End Date' }].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                <input type="date" value={form[f.key] ? form[f.key].substring(0, 10) : ''}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModalType(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium">Cancel</button>
            <button onClick={saveProject} disabled={saving}
              className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              {saving ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Add/Edit Cert Modal */}
      <Modal isOpen={modalType === 'cert' || modalType === 'edit_cert'} onClose={() => setModalType(null)}
        title={modalType === 'edit_cert' ? 'Edit Certification' : 'Add Certification'}>
        <div className="space-y-4">
          {[
            { key: 'name', label: 'Certification Name *', placeholder: 'AWS Solutions Architect' },
            { key: 'issuer', label: 'Issuing Organization *', placeholder: 'Amazon Web Services' },
            { key: 'credentialId', label: 'Credential ID', placeholder: 'ABC-123456' },
            { key: 'credentialUrl', label: 'Credential URL', placeholder: 'https://verify.credly.com/...' },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
              <input type="text" value={form[f.key] || ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                placeholder={f.placeholder}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            {[{ key: 'issueDate', label: 'Issue Date' }, { key: 'expiryDate', label: 'Expiry Date' }].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                <input type="date" value={form[f.key] ? form[f.key].substring(0, 10) : ''}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              </div>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModalType(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium">Cancel</button>
            <button onClick={saveCert} disabled={saving}
              className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              {saving ? 'Saving...' : 'Save Certification'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Add Achievement Modal */}
      <Modal isOpen={modalType === 'achievement'} onClose={() => setModalType(null)} title="Add Achievement">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title *</label>
            <input type="text" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="1st Place in Hackathon"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
            <textarea rows={3} value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Brief description..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
              <select value={form.category || ''} onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
                <option value="">Select</option>
                <option value="academic">Academic</option>
                <option value="technical">Technical</option>
                <option value="sports">Sports</option>
                <option value="cultural">Cultural</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date</label>
              <input type="date" value={form.date || ''} onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModalType(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium">Cancel</button>
            <button onClick={saveAchievement} disabled={saving}
              className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              {saving ? 'Saving...' : 'Add Achievement'}
            </button>
          </div>
        </div>
      </Modal>

      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white shadow-2xl ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-500'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Portfolio;
