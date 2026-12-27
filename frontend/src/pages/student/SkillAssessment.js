import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import api from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';

const LEVEL_COLORS = {
  Excellent: 'bg-green-100 text-green-700 border-green-200',
  Good: 'bg-blue-100 text-blue-700 border-blue-200',
  Average: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Poor: 'bg-red-100 text-red-700 border-red-200',
};

const SkillAssessment = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('loading'); // loading | intro | quiz | results
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const init = async () => {
      try {
        const [qRes, rRes] = await Promise.allSettled([
          api.get('/assessment/questions'),
          api.get('/assessment/my-result'),
        ]);
        if (qRes.status === 'fulfilled') setQuestions(qRes.value.data.data || []);
        if (rRes.status === 'fulfilled' && rRes.value.data.data) {
          setResult(rRes.value.data.data);
          setStep('results');
        } else {
          setStep('intro');
        }
      } catch {
        setError('Failed to load assessment');
        setStep('intro');
      }
    };
    init();
  }, []);

  const submitAssessment = useCallback(async (finalAnswers) => {
    setSubmitting(true);
    setError('');
    try {
      const responses = questions.map((q) => ({
        questionId: q.id,
        question: q.question,
        selectedOption: finalAnswers[q.id] || '',
        category: q.category,
      }));
      const { data } = await api.post('/assessment/submit', { responses });
      setResult(data.data);
      setStep('results');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit assessment');
      setStep('quiz');
    } finally {
      setSubmitting(false);
    }
  }, [questions]);

  // Timer
  useEffect(() => {
    if (step !== 'quiz' || submitting) return;
    if (timeLeft <= 0) {
      submitAssessment(answers);
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [step, timeLeft, answers, submitting, submitAssessment]);

  const startQuiz = () => {
    setStep('quiz');
    setTimeLeft(30 * 60);
    setAnswers({});
    setCurrentIdx(0);
  };

  const retake = async () => {
    setResult(null);
    setAnswers({});
    setCurrentIdx(0);
    setTimeLeft(30 * 60);
    setStep('quiz');
  };

  if (step === 'loading') return <LoadingSpinner fullPage={false} />;

  // ---------- INTRO ----------
  if (step === 'intro') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 text-center text-white"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <div className="text-5xl mb-4">🎯</div>
            <h1 className="text-2xl font-bold">Skill Assessment</h1>
            <p className="text-white/80 mt-2 text-sm">Evaluate your technical & soft-skill strengths</p>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: '❓', num: questions.length, label: 'Questions' },
                { icon: '⏱️', num: '30', label: 'Minutes' },
                { icon: '📚', num: '5', label: 'Categories' },
              ].map((s) => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="text-xl font-bold text-gray-800">{s.num}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="bg-indigo-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-indigo-800 font-medium mb-2">What gets assessed:</p>
              <div className="flex flex-wrap gap-2">
                {['Technical', 'Aptitude', 'Communication', 'Problem Solving', 'Domain Knowledge'].map((c) => (
                  <span key={c} className="text-xs bg-white text-indigo-600 px-3 py-1 rounded-full font-medium border border-indigo-100">{c}</span>
                ))}
              </div>
            </div>
            {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
            <button onClick={startQuiz}
              className="w-full py-3 rounded-xl text-white font-semibold text-sm shadow-lg"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              Start Assessment →
            </button>
            <p className="text-center text-xs text-gray-400 mt-3">Once started, a 30-minute countdown begins</p>
          </div>
        </div>
      </div>
    );
  }

  // ---------- QUIZ ----------
  if (step === 'quiz') {
    const q = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const progress = (answeredCount / questions.length) * 100;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
      <div className="max-w-3xl mx-auto">
        {/* Top bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-gray-700">Question {currentIdx + 1} of {questions.length}</span>
            <span className={`font-mono text-sm font-bold px-3 py-1 rounded-lg ${minutes < 5 ? 'bg-red-50 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}>
              ⏱ {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
          <div className="bg-gray-100 rounded-full h-1.5">
            <div className="rounded-full h-1.5 transition-all duration-300"
              style={{ width: `${progress}%`, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}></div>
          </div>
          <p className="text-xs text-gray-400 mt-2">{answeredCount} answered • {questions.length - answeredCount} remaining</p>
        </div>

        {/* Question card */}
        {q && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <span className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-medium">{q.category}</span>
            <h2 className="text-lg font-semibold text-gray-800 mt-4">{q.question}</h2>
            <div className="mt-6 space-y-3">
              {q.options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const selected = answers[q.id] === letter;
                return (
                  <button key={idx}
                    onClick={() => setAnswers({ ...answers, [q.id]: letter })}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}>
                    <span className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-sm font-bold ${
                      selected ? 'bg-indigo-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>{letter}</span>
                    <span className="text-sm text-gray-700">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Nav */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
              <button onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))} disabled={currentIdx === 0}
                className="px-4 py-2 rounded-lg text-gray-600 text-sm font-medium disabled:opacity-40 hover:bg-gray-50">
                ← Previous
              </button>
              <span className="text-xs text-gray-400">Q {currentIdx + 1}/{questions.length}</span>
              {currentIdx < questions.length - 1 ? (
                <button onClick={() => setCurrentIdx(currentIdx + 1)}
                  className="px-6 py-2 rounded-lg text-white text-sm font-medium"
                  style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                  Next →
                </button>
              ) : (
                <button onClick={() => submitAssessment(answers)} disabled={submitting || answeredCount < questions.length}
                  className="px-6 py-2 rounded-lg text-white text-sm font-medium disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' }}>
                  {submitting ? 'Submitting...' : answeredCount < questions.length ? `Answer all (${answeredCount}/${questions.length})` : '✓ Submit Assessment'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Question navigator */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mt-6">
          <p className="text-xs text-gray-500 font-medium mb-3">Quick Navigate</p>
          <div className="flex flex-wrap gap-2">
            {questions.map((_, idx) => (
              <button key={idx} onClick={() => setCurrentIdx(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                  idx === currentIdx
                    ? 'bg-indigo-500 text-white'
                    : answers[questions[idx].id]
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }`}>
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
        {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}
      </div>
    );
  }

  // ---------- RESULTS ----------
  if (step === 'results' && result) {
    const radarData = result.skillScores.map((s) => ({ subject: s.category, score: s.percentage }));
    const levelClass = LEVEL_COLORS[result.overallLevel] || LEVEL_COLORS.Average;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Score hero */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <p className="text-sm text-gray-500 font-medium">Assessment Complete</p>
          <div className="text-6xl font-bold text-transparent bg-clip-text mt-4"
            style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            {result.overallPercentage?.toFixed(0)}%
          </div>
          <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold border-2 mt-4 ${levelClass}`}>
            {result.overallLevel}
          </div>
          <p className="text-xs text-gray-400 mt-4">
            Completed on {new Date(result.assessmentDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Radar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4">Skill Profile</h3>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e0e7ff" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Per-category bars */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4">Category Breakdown</h3>
            <div className="space-y-4">
              {result.skillScores.map((s) => (
                <div key={s.category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700 font-medium">{s.category}</span>
                    <span className="text-gray-500">{s.score}/{s.maxScore} • {s.percentage}%</span>
                  </div>
                  <div className="bg-gray-100 rounded-full h-2.5">
                    <div className="h-2.5 rounded-full transition-all duration-700"
                      style={{
                        width: `${s.percentage}%`,
                        background: s.percentage >= 85 ? '#22c55e' : s.percentage >= 65 ? '#6366f1' : s.percentage >= 40 ? '#eab308' : '#ef4444',
                      }}></div>
                  </div>
                  <span className={`text-xs mt-1 inline-block px-2 py-0.5 rounded-full ${LEVEL_COLORS[s.level] || ''}`}>{s.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended roles */}
        {result.recommendedRoles?.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4">🎯 Recommended Career Roles</h3>
            <div className="flex flex-wrap gap-2">
              {result.recommendedRoles.map((role) => (
                <span key={role} className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100">
                  {role}
                </span>
              ))}
            </div>
            <div className="mt-4 p-4 bg-purple-50 rounded-xl">
              <p className="text-sm text-purple-800">
                💡 Based on your profile, we recommend exploring opportunities in these areas.
                Head to <span className="font-bold">Jobs & Internships</span> to apply.
              </p>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={retake}
            className="flex-1 py-3 rounded-xl border-2 border-indigo-200 text-indigo-600 font-semibold text-sm hover:bg-indigo-50 transition-colors">
            🔄 Retake Assessment
          </button>
          <button onClick={() => navigate('/student/jobs')}
            className="flex-1 py-3 rounded-xl text-white font-semibold text-sm shadow-lg"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            Browse Jobs Based on Skills →
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default SkillAssessment;
