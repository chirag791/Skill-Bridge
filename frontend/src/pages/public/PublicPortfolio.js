import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const PublicPortfolio = () => {
  const { userId } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPortfolio = async () => {
      setLoading(true);
      try {
        const portRes = await api.get(`/portfolio/${userId}`);
        setPortfolio(portRes.data?.data);
        try {
          const userRes = await api.get(`/users/${userId}`);
          setUser(userRes.data?.data);
        } catch {}
      } catch {
        setError('Portfolio not found or is private');
      } finally {
        setLoading(false);
      }
    };
    loadPortfolio();
  }, [userId]);

  if (loading) return <LoadingSpinner />;
  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="text-5xl mb-3">🔒</div>
        <p className="text-gray-600 font-medium">{error}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="text-white py-12 px-6 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-white/10 rounded-full"></div>
        <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-white/10 rounded-full"></div>
        <div className="relative z-10">
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold bg-white/20 backdrop-blur-sm mx-auto mb-4">
            {user?.name?.charAt(0)?.toUpperCase() || '?'}
          </div>
          <h1 className="text-3xl font-bold">{user?.name || 'Student Portfolio'}</h1>
          <p className="text-white/80 mt-2">{user?.institution} {user?.department && `• ${user.department}`}</p>
          {user?.bio && <p className="text-white/70 mt-3 max-w-lg mx-auto text-sm">{user.bio}</p>}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Skills */}
        {user?.skills?.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">⚡ Skills</h2>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((s, i) => (
                <span key={i} className="px-3 py-1.5 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 border border-indigo-100 capitalize">
                  {s.skillName} <span className="text-indigo-400 text-xs">• {s.level}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {portfolio?.projects?.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">💻 Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolio.projects.map((p) => (
                <div key={p._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <h3 className="font-bold text-gray-800">{p.title}</h3>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-4">{p.description}</p>
                  {p.techStack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.techStack.map((t) => (
                        <span key={t} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md font-medium">{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-4 mt-4 pt-3 border-t border-gray-50">
                    {p.githubLink && (
                      <a href={p.githubLink} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-gray-500 hover:text-gray-700 font-medium">🐙 GitHub</a>
                    )}
                    {p.liveLink && (
                      <a href={p.liveLink} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-indigo-600 hover:underline font-medium">🔗 Live Demo</a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {portfolio?.certifications?.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">🏅 Certifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolio.certifications.map((c) => (
                <div key={c._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-3">
                  <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">🏅</div>
                  <div>
                    <h3 className="font-bold text-gray-800">{c.name}</h3>
                    <p className="text-sm text-gray-500">{c.issuer}</p>
                    {c.issueDate && <p className="text-xs text-gray-400 mt-1">{new Date(c.issueDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>}
                    {c.credentialUrl && (
                      <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:underline mt-1 inline-block">🔗 Verify</a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Achievements */}
        {portfolio?.achievements?.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">🏆 Achievements</h2>
            <div className="space-y-3">
              {portfolio.achievements.map((a, idx) => (
                <div key={a._id || idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-4">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">🏆</div>
                  <div>
                    <h3 className="font-bold text-gray-800">{a.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{a.description}</p>
                    {a.date && <p className="text-xs text-gray-400 mt-1">{new Date(a.date).toLocaleDateString('en-IN')}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Print button */}
        <div className="text-center py-4">
          <button onClick={() => window.print()}
            className="px-6 py-3 rounded-xl text-white font-semibold text-sm shadow-lg"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            🖨️ Print / Download PDF
          </button>
          <p className="text-xs text-gray-400 mt-2">Use browser's print dialog to save as PDF</p>
        </div>
      </div>
    </div>
  );
};

export default PublicPortfolio;
