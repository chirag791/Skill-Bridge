import React from 'react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ icon, title, text }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
    <div className="w-12 h-12 bg-indigo-100 text-2xl rounded-xl flex items-center justify-center mb-4">{icon}</div>
    <h3 className="font-bold text-gray-800 text-lg">{title}</h3>
    <p className="text-sm text-gray-500 mt-2 leading-relaxed">{text}</p>
  </div>
);

const RoleCard = ({ icon, title, points, color }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
    <div className={`w-12 h-12 ${color} text-2xl rounded-xl flex items-center justify-center mb-4`}>{icon}</div>
    <h3 className="font-bold text-gray-800">{title}</h3>
    <ul className="mt-3 space-y-1.5 flex-1">
      {points.map((p) => (
        <li key={p} className="text-sm text-gray-500 flex items-start gap-2">
          <span className="text-indigo-500 mt-0.5">✓</span> {p}
        </li>
      ))}
    </ul>
    <Link to="/login" className="mt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline">
      Login as {title.split(' — ')[0]} →
    </Link>
  </div>
);

const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl text-white font-bold flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>SB</span>
            <span className="font-extrabold text-gray-800 text-lg">Skill Bridge</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#features" className="hidden sm:block text-sm text-gray-500 hover:text-gray-800">Features</a>
            <a href="#roles" className="hidden sm:block text-sm text-gray-500 hover:text-gray-800">For Everyone</a>
            <a href="#contact" className="hidden sm:block text-sm text-gray-500 hover:text-gray-800">Contact</a>
            <Link to="/login" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 px-3 py-2">Login</Link>
            <Link to="/register" className="text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl px-4 py-2.5 transition-colors">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.18), transparent)' }} />
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 text-center relative">
          <span className="inline-block text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full px-4 py-1.5 mb-6">🎓 Academia meets Industry</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
            Bridge the gap between
            <span className="block mt-1 bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>classrooms and careers</span>
          </h1>
          <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            One platform for skill assessment, intelligent job matching, internships & placements,
            digital portfolios, and institution-wide analytics — connecting students, academicians,
            and industry partners.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="font-semibold text-white rounded-2xl px-8 py-4 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              Create Free Account
            </Link>
            <Link to="/login" className="font-semibold text-gray-700 bg-white border border-gray-200 rounded-2xl px-8 py-4 hover:border-indigo-300 hover:text-indigo-600 transition-colors shadow-sm">
              Try Demo Accounts
            </Link>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              ['30', 'Assessment Questions'],
              ['4', 'User Roles'],
              ['5', 'Skill Categories'],
              ['100%', 'Free for Students'],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="text-3xl font-extrabold text-gray-800">{v}</p>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Everything you need, in one platform</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Built for the complete journey — from measuring skills to getting placed.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard icon="🧠" title="Skill Assessment" text="Structured 30-question assessment across 5 categories — Technical, Aptitude, Communication, Problem Solving, and Domain Knowledge — with automated scoring." />
          <FeatureCard icon="🎯" title="Smart Job Matching" text="Role recommendations generated from your skill profile. Find internships, placements, live projects, and research collaborations." />
          <FeatureCard icon="💼" title="Internship & Placement" text="Post, discover, and track opportunities through the full application lifecycle — shortlist, interview, selection, and feedback." />
          <FeatureCard icon="📁" title="Digital Portfolio" text="A verified, shareable showcase of your projects, certifications, achievements, and publications with a public URL." />
          <FeatureCard icon="📊" title="Analytics Dashboard" text="Institution-wide placement trends, skill gap analysis, top recruiters, and application funnels — all visualized." />
          <FeatureCard icon="🔔" title="Real-time Notifications" text="Stay updated on application status changes, interview schedules, and new opportunities matching your profile." />
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Built for every role</h2>
            <p className="text-gray-500 mt-3">Four connected dashboards, one ecosystem.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <RoleCard icon="🎓" title="Students — Assess, Apply, Get Placed" color="bg-blue-100" points={['30-question skill assessment', 'Radar chart skill profile', 'Browse & apply to jobs', 'Track application status', 'Digital portfolio']} />
            <RoleCard icon="🏢" title="Industry — Hire Top Talent" color="bg-purple-100" points={['Post jobs & internships', 'View applicant skill profiles', 'Shortlist & schedule interviews', 'Application funnel analytics']} />
            <RoleCard icon="👩‍🏫" title="Academicians — Research & Mentor" color="bg-green-100" points={['Research collaborations', 'FDP program listings', 'Publications portfolio', 'Student mentorship insights']} />
            <RoleCard icon="🛡️" title="Admins — Everything in View" color="bg-red-100" points={['Platform-wide statistics', 'Placement trend charts', 'Skill gap analysis', 'User management']} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">How it works</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            ['01', 'Create your account', 'Register as a student, academician, or industry partner in under a minute.'],
            ['02', 'Take the assessment', 'Complete the 30-question skill assessment to generate your skill profile.'],
            ['03', 'Get matched & apply', 'Receive role recommendations and apply to opportunities that fit you.'],
            ['04', 'Track to selection', 'Follow every status update from shortlist to interview to final selection.'],
          ].map(([n, t, d]) => (
            <div key={n} className="relative">
              <span className="text-5xl font-extrabold text-indigo-100 absolute -top-4 -left-1 select-none">{n}</span>
              <div className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
                <h3 className="font-bold text-gray-800">{t}</h3>
                <p className="text-sm text-gray-500 mt-2">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
          <h2 className="text-3xl md:text-4xl font-extrabold">Ready to bridge your skills to your career?</h2>
          <p className="mt-4 text-indigo-100 max-w-xl mx-auto">Join Skill Bridge today — it's free for students and academicians of partner institutions.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-indigo-700 font-bold rounded-2xl px-8 py-4 hover:bg-indigo-50 transition-colors">Register Now</Link>
            <Link to="/login" className="border-2 border-white/60 text-white font-bold rounded-2xl px-8 py-4 hover:bg-white/10 transition-colors">Login</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-gray-400">
        <div className="max-w-6xl mx-auto px-4 py-12 grid sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-lg text-white font-bold flex items-center justify-center text-sm" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>SB</span>
              <span className="font-bold text-white">Skill Bridge</span>
            </div>
            <p className="text-sm leading-relaxed">An intelligent academia–industry collaboration and career development platform.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4>
            <ul className="text-sm space-y-2">
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li><Link to="/register" className="hover:text-white">Register</Link></li>
              <li><a href="#features" className="hover:text-white">Features</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Project</h4>
            <p className="text-sm">B.Tech CSE (AI & ML) — Panipat Institute of Engineering & Technology, Samalkha.</p>
            <p className="text-sm mt-2">Team: Chirag Saini, Bhavya, Satnam. Supervisor: Dr. Deepak Singla.</p>
          </div>
        </div>
        <div className="border-t border-gray-800 py-4 text-center text-xs">© 2025 Skill Bridge — B.Tech Project, PIET Samalkha</div>
      </footer>
    </div>
  );
};

export default Landing;
