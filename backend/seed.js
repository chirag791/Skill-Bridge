/**
 * Skill Bridge - Rich Database Seed Script
 * Creates demo accounts, jobs, applications, portfolios and assessments
 * Run: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');
const Portfolio = require('./models/Portfolio');
const SkillAssessment = require('./models/SkillAssessment');
const Notification = require('./models/Notification');
const questions = require('./data/questions');

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);
const daysFromNow = (n) => new Date(Date.now() + n * 24 * 60 * 60 * 1000);

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear all existing collections
    await Promise.all([
      User.deleteMany({}),
      Job.deleteMany({}),
      Application.deleteMany({}),
      Portfolio.deleteMany({}),
      SkillAssessment.deleteMany({}),
      Notification.deleteMany({}),
    ]);
    console.log('🧹 Cleared existing data');

    // ---------- USERS ----------
    const users = await User.create([
      {
        name: 'Demo Student',
        email: 'student@demo.com',
        password: 'demo1234',
        role: 'student',
        institution: 'Panipat Institute of Engineering & Technology',
        department: 'CSE AI & ML',
        rollNumber: '28240001',
        semester: 5,
        cgpa: 8.2,
        phone: '+91 98123 40001',
        bio: 'B.Tech student passionate about AI/ML and Web Development. Looking for internship opportunities in machine learning and full-stack development.',
        skills: [
          { skillName: 'JavaScript', level: 'intermediate' },
          { skillName: 'Python', level: 'advanced' },
          { skillName: 'React', level: 'intermediate' },
          { skillName: 'Machine Learning', level: 'intermediate' },
          { skillName: 'Node.js', level: 'beginner' },
          { skillName: 'SQL', level: 'intermediate' },
        ],
      },
      {
        name: 'Aarav Sharma',
        email: 'aarav@demo.com',
        password: 'demo1234',
        role: 'student',
        institution: 'Panipat Institute of Engineering & Technology',
        department: 'CSE AI & ML',
        rollNumber: '28240002',
        semester: 7,
        cgpa: 9.0,
        phone: '+91 98123 40002',
        bio: 'Competitive programmer and open-source contributor. Interested in backend systems and cloud infrastructure.',
        skills: [
          { skillName: 'Java', level: 'expert' },
          { skillName: 'C++', level: 'advanced' },
          { skillName: 'Data Structures', level: 'advanced' },
          { skillName: 'AWS', level: 'intermediate' },
          { skillName: 'Docker', level: 'beginner' },
        ],
      },
      {
        name: 'Priya Verma',
        email: 'priya@demo.com',
        password: 'demo1234',
        role: 'student',
        institution: 'Panipat Institute of Engineering & Technology',
        department: 'CSE AI & ML',
        rollNumber: '28240003',
        semester: 5,
        cgpa: 8.7,
        bio: 'Data science enthusiast. Built multiple ML projects on computer vision and NLP.',
        skills: [
          { skillName: 'Python', level: 'advanced' },
          { skillName: 'Machine Learning', level: 'advanced' },
          { skillName: 'TensorFlow', level: 'intermediate' },
          { skillName: 'Data Visualization', level: 'intermediate' },
        ],
      },
      {
        name: 'Rohit Kumar',
        email: 'rohit@demo.com',
        password: 'demo1234',
        role: 'student',
        institution: 'Panipat Institute of Engineering & Technology',
        department: 'CSE AI & ML',
        rollNumber: '28240004',
        semester: 6,
        cgpa: 7.8,
        bio: 'Frontend developer with an eye for design. Love building pixel-perfect UIs with React.',
        skills: [
          { skillName: 'React', level: 'advanced' },
          { skillName: 'Tailwind CSS', level: 'advanced' },
          { skillName: 'JavaScript', level: 'intermediate' },
          { skillName: 'Figma', level: 'intermediate' },
        ],
      },
      {
        name: 'TechCorp HR',
        email: 'industry@demo.com',
        password: 'demo1234',
        role: 'industry',
        institution: 'TechCorp Solutions Pvt. Ltd.',
        companyName: 'TechCorp Solutions Pvt. Ltd.',
        companyWebsite: 'https://techcorp.example.com',
        designation: 'HR Manager',
      },
      {
        name: 'InnovateLabs Recruiter',
        email: 'innovate@demo.com',
        password: 'demo1234',
        role: 'industry',
        institution: 'InnovateLabs Technologies',
        companyName: 'InnovateLabs Technologies',
        companyWebsite: 'https://innovatelabs.example.com',
        designation: 'Talent Acquisition Lead',
      },
      {
        name: 'Platform Admin',
        email: 'admin@demo.com',
        password: 'demo1234',
        role: 'admin',
        institution: 'Panipat Institute of Engineering & Technology',
        department: 'Administration',
      },
      {
        name: 'Dr. Deepak Singla',
        email: 'faculty@demo.com',
        password: 'demo1234',
        role: 'academician',
        institution: 'Panipat Institute of Engineering & Technology',
        department: 'CSE AI & ML',
        designation: 'Asst. Professor',
        phone: '+91 98123 40010',
        bio: 'Research areas: Machine Learning, Computer Vision, and AI in Education. 12 years of teaching experience, 25+ publications.',
      },
    ]);
    console.log(`✅ Created ${users.length} users`);

    const [student, aarav, priya, rohit, techcorp, innovate, admin, faculty] = users;

    // ---------- JOBS ----------
    const jobs = await Job.create([
      {
        title: 'Machine Learning Intern',
        description: 'Join our AI team to build and deploy machine learning models for real-world problems. You will work on data pipelines, model training, and evaluation under senior mentorship.',
        company: 'TechCorp Solutions Pvt. Ltd.',
        postedBy: techcorp._id,
        type: 'internship',
        skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
        stipend: 20000,
        duration: '6 months',
        location: 'Gurugram',
        mode: 'hybrid',
        eligibility: { minCGPA: 7.5, branches: ['CSE AI & ML', 'CSE', 'IT'], semester: 5 },
        applicationDeadline: daysFromNow(30),
        startDate: daysFromNow(45),
        status: 'active',
        createdAt: daysAgo(20),
      },
      {
        title: 'Full Stack Developer (React + Node)',
        description: 'We are looking for a full stack developer intern to build modern web applications. You will work on both frontend (React, Tailwind) and backend (Node.js, MongoDB) of our flagship products.',
        company: 'InnovateLabs Technologies',
        postedBy: innovate._id,
        type: 'internship',
        skills: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Tailwind CSS'],
        stipend: 25000,
        duration: '3 months',
        location: 'Remote',
        mode: 'remote',
        eligibility: { minCGPA: 7, branches: ['CSE AI & ML', 'CSE', 'IT'], semester: 4 },
        applicationDeadline: daysFromNow(20),
        startDate: daysFromNow(35),
        status: 'active',
        createdAt: daysAgo(15),
      },
      {
        title: 'Software Engineer — Fresher (Placement)',
        description: 'On-campus placement drive for final-year students. Selected candidates will join as Software Engineers working on scalable backend systems, APIs, and cloud services.',
        company: 'TechCorp Solutions Pvt. Ltd.',
        postedBy: techcorp._id,
        type: 'placement',
        skills: ['Java', 'Data Structures', 'SQL', 'AWS', 'Node.js'],
        salary: 600000,
        duration: 'Full-time',
        location: 'Noida',
        mode: 'onsite',
        eligibility: { minCGPA: 7.5, branches: ['CSE AI & ML', 'CSE'], semester: 8 },
        applicationDeadline: daysFromNow(15),
        status: 'active',
        createdAt: daysAgo(10),
      },
      {
        title: 'Data Analyst Apprenticeship',
        description: 'Apprenticeship program for students interested in data analytics. Learn SQL, Power BI, and statistical analysis while working on live business dashboards.',
        company: 'InnovateLabs Technologies',
        postedBy: innovate._id,
        type: 'apprenticeship',
        skills: ['SQL', 'Python', 'Data Visualization', 'Excel'],
        stipend: 12000,
        duration: '4 months',
        location: 'Delhi',
        mode: 'onsite',
        eligibility: { minCGPA: 6.5, branches: ['CSE AI & ML', 'CSE', 'IT'], semester: 4 },
        applicationDeadline: daysFromNow(25),
        status: 'active',
        createdAt: daysAgo(12),
      },
      {
        title: 'AI Research Live Project',
        description: 'Collaborate with our research division on an NLP project for Indian regional languages. Ideal for students who want research experience and a publication opportunity.',
        company: 'TechCorp Solutions Pvt. Ltd.',
        postedBy: techcorp._id,
        type: 'live_project',
        skills: ['Python', 'Machine Learning', 'NLP', 'Research'],
        stipend: 15000,
        duration: '5 months',
        location: 'Remote',
        mode: 'remote',
        eligibility: { minCGPA: 8, branches: ['CSE AI & ML'], semester: 5 },
        applicationDeadline: daysFromNow(10),
        status: 'active',
        createdAt: daysAgo(8),
      },
      {
        title: 'Industry Research Collaboration: Computer Vision',
        description: 'Joint research collaboration opportunity for academicians — applied computer vision for quality inspection in manufacturing. Sponsored by TechCorp R&D.',
        company: 'TechCorp Solutions Pvt. Ltd.',
        postedBy: techcorp._id,
        type: 'research',
        skills: ['Computer Vision', 'Deep Learning', 'Python', 'Research'],
        stipend: 50000,
        duration: '12 months',
        location: 'Panipat',
        mode: 'hybrid',
        applicationDeadline: daysFromNow(40),
        status: 'active',
        createdAt: daysAgo(6),
      },
      {
        title: 'Campus Hiring: DevOps Intern',
        description: 'Support our platform team with CI/CD pipelines, container orchestration, and infrastructure automation.',
        company: 'InnovateLabs Technologies',
        postedBy: innovate._id,
        type: 'internship',
        skills: ['Docker', 'AWS', 'Linux', 'CI/CD'],
        stipend: 18000,
        duration: '6 months',
        location: 'Remote',
        mode: 'remote',
        eligibility: { minCGPA: 7, branches: ['CSE AI & ML', 'CSE', 'IT'], semester: 5 },
        applicationDeadline: daysAgo(2),
        status: 'closed',
        createdAt: daysAgo(30),
      },
    ]);
    console.log(`✅ Created ${jobs.length} jobs`);

    const [mlIntern, fullStack, swePlacement, dataAnalyst, aiProject, research, devops] = jobs;

    // ---------- APPLICATIONS ----------
    const mkApp = (jobId, applicantId, status, extra = {}) => ({
      jobId,
      applicantId,
      status,
      coverLetter: `I am very interested in this opportunity as it aligns perfectly with my skills and career goals. I have relevant project experience and I am eager to contribute and learn.`,
      ...extra,
    });

    const applications = await Application.create([
      mkApp(mlIntern._id, student._id, 'interview_scheduled', {
        interviewDate: daysFromNow(5),
        interviewMode: 'online',
        interviewLink: 'https://meet.techcorp.example.com/ml-intern-01',
        createdAt: daysAgo(18),
      }),
      mkApp(mlIntern._id, priya._id, 'selected', {
        feedback: 'Excellent ML fundamentals and strong project portfolio. Welcome to the team!',
        createdAt: daysAgo(17),
      }),
      mkApp(mlIntern._id, aarav._id, 'rejected', {
        feedback: 'Good DSA skills but limited ML exposure for this role.',
        createdAt: daysAgo(16),
      }),
      mkApp(fullStack._id, student._id, 'shortlisted', {
        createdAt: daysAgo(12),
      }),
      mkApp(fullStack._id, rohit._id, 'interview_scheduled', {
        interviewDate: daysFromNow(3),
        interviewMode: 'online',
        interviewLink: 'https://meet.innovatelabs.example.com/fsd-02',
        createdAt: daysAgo(11),
      }),
      mkApp(fullStack._id, aarav._id, 'applied', { createdAt: daysAgo(9) }),
      mkApp(swePlacement._id, aarav._id, 'selected', {
        feedback: 'Outstanding problem-solving in all interview rounds. Offer letter sent.',
        createdAt: daysAgo(8),
      }),
      mkApp(swePlacement._id, student._id, 'applied', { createdAt: daysAgo(7) }),
      mkApp(swePlacement._id, rohit._id, 'applied', { createdAt: daysAgo(6) }),
      mkApp(swePlacement._id, priya._id, 'shortlisted', { createdAt: daysAgo(5) }),
      mkApp(dataAnalyst._id, priya._id, 'shortlisted', { createdAt: daysAgo(10) }),
      mkApp(dataAnalyst._id, student._id, 'applied', { createdAt: daysAgo(9) }),
      mkApp(dataAnalyst._id, rohit._id, 'rejected', {
        feedback: 'Profile better suited to frontend roles.',
        createdAt: daysAgo(8),
      }),
      mkApp(aiProject._id, priya._id, 'interview_scheduled', {
        interviewDate: daysFromNow(7),
        interviewMode: 'online',
        interviewLink: 'https://meet.techcorp.example.com/nlp-01',
        createdAt: daysAgo(5),
      }),
      mkApp(aiProject._id, student._id, 'applied', { createdAt: daysAgo(4) }),
      mkApp(devops._id, aarav._id, 'rejected', {
        feedback: 'Position closed early — openings filled.',
        createdAt: daysAgo(25),
      }),
    ]);
    console.log(`✅ Created ${applications.length} applications`);

    // ---------- PORTFOLIOS ----------
    await Portfolio.create([
      {
        userId: student._id,
        projects: [
          {
            title: 'Placement Predictor — ML Web App',
            description: 'End-to-end web app that predicts student placement probability using a Random Forest model. React frontend, Flask API, deployed on Render.',
            techStack: ['React', 'Python', 'scikit-learn', 'Flask'],
            githubLink: 'https://github.com/demo-student/placement-predictor',
            liveLink: 'https://placement-predictor.demo.example.com',
            startDate: daysAgo(120),
            endDate: daysAgo(60),
          },
          {
            title: 'Skill Bridge (This Platform!)',
            description: 'Academia-industry collaboration platform with skill assessments, job matching, and digital portfolios. MERN stack.',
            techStack: ['MongoDB', 'Express', 'React', 'Node.js'],
            githubLink: 'https://github.com/demo-student/skill-bridge',
            startDate: daysAgo(45),
          },
          {
            title: 'ChatVerse — Real-time Chat',
            description: 'Real-time group chat application with typing indicators and read receipts using Socket.IO.',
            techStack: ['Node.js', 'Socket.IO', 'React'],
            githubLink: 'https://github.com/demo-student/chatverse',
            startDate: daysAgo(200),
            endDate: daysAgo(150),
          },
        ],
        certifications: [
          { name: 'Machine Learning Specialization', issuer: 'Coursera (DeepLearning.AI)', issueDate: daysAgo(90), credentialId: 'ML-SPEC-2024-8821', credentialUrl: 'https://coursera.org/verify/ML-SPEC-2024-8821' },
          { name: 'Meta Front-End Developer', issuer: 'Coursera (Meta)', issueDate: daysAgo(160), credentialId: 'MFE-2024-1042' },
          { name: 'Python (Advanced)', issuer: 'HackerRank', issueDate: daysAgo(210), credentialId: 'HR-PY-ADV-5521' },
        ],
        achievements: [
          { title: 'Winner — Institute Hackathon 2024', description: '1st place among 40 teams for an AI-based accessibility solution.', date: daysAgo(75), category: 'Competition' },
          { title: 'Smart India Hackathon — Finalist', description: 'Reached national finals with a computer vision project for crop disease detection.', date: daysAgo(140), category: 'Competition' },
          { title: 'Google Cloud Career Launchpad — Level 2', description: 'Completed all level-2 skill badges.', date: daysAgo(50), category: 'Badge' },
        ],
        isPublic: true,
      },
      {
        userId: priya._id,
        projects: [
          {
            title: 'Crop Disease Detection (CNN)',
            description: 'Deep learning model classifying 15 crop diseases from leaf images with 94% accuracy. Deployed as a Streamlit app.',
            techStack: ['Python', 'TensorFlow', 'Streamlit', 'CNN'],
            githubLink: 'https://github.com/priya-demo/crop-disease',
            startDate: daysAgo(180),
            endDate: daysAgo(100),
          },
          {
            title: 'Resume Screening NLP Bot',
            description: 'NLP pipeline that ranks resumes against job descriptions using TF-IDF and BERT embeddings.',
            techStack: ['Python', 'BERT', 'scikit-learn'],
            githubLink: 'https://github.com/priya-demo/resume-nlp',
            startDate: daysAgo(70),
          },
        ],
        certifications: [
          { name: 'Deep Learning Specialization', issuer: 'Coursera (DeepLearning.AI)', issueDate: daysAgo(130), credentialId: 'DL-SPEC-2024-3390' },
          { name: 'TensorFlow Developer Certificate', issuer: 'Google', issueDate: daysAgo(80), credentialId: 'TF-DEV-2024-774' },
        ],
        achievements: [
          { title: 'Paper: "Vision Transformers for Low-Resource Agriculture"', description: 'Presented at IEEE Student Conference 2024.', date: daysAgo(30), category: 'Publication' },
          { title: 'Kaggle Expert (Notebooks)', description: 'Achieved Kaggle Expert tier.', date: daysAgo(60), category: 'Badge' },
        ],
        isPublic: true,
      },
      {
        userId: rohit._id,
        projects: [
          {
            title: 'DevUI — Component Library',
            description: 'Open-source React component library with 40+ accessible components styled with Tailwind. 500+ GitHub stars.',
            techStack: ['React', 'Tailwind CSS', 'Storybook'],
            githubLink: 'https://github.com/rohit-demo/devui',
            liveLink: 'https://devui.demo.example.com',
            startDate: daysAgo(150),
          },
        ],
        certifications: [
          { name: 'Meta Front-End Developer', issuer: 'Coursera (Meta)', issueDate: daysAgo(100), credentialId: 'MFE-2024-2287' },
        ],
        achievements: [
          { title: 'Hacktoberfest 2024 — 50 PRs merged', description: 'Contributed to 12 open-source repositories.', date: daysAgo(45), category: 'Open Source' },
        ],
        isPublic: true,
      },
      {
        userId: faculty._id,
        projects: [
          {
            title: 'AI for Education Research Group',
            description: 'Departmental research group exploring adaptive learning systems and automated assessment.',
            techStack: ['Python', 'Machine Learning', 'NLP'],
            startDate: daysAgo(300),
          },
        ],
        publications: [
          { title: 'Adaptive Quiz Generation using LLMs', journal: 'International Journal of AI in Education', year: 2024, link: 'https://doi.example.com/10.1000/aiied.2024.55' },
          { title: 'A Survey on AI-Based Student Performance Prediction', journal: 'IEEE Access', year: 2023, link: 'https://doi.example.com/10.1109/access.2023.99' },
        ],
        certifications: [
          { name: 'FDP: AI/ML for Engineering Faculty', issuer: 'AICTE', issueDate: daysAgo(200), credentialId: 'FDP-AIML-2024-119' },
        ],
        achievements: [
          { title: 'Best Paper Award — ICAI 2024', description: 'For the paper on adaptive quiz generation.', date: daysAgo(60), category: 'Award' },
        ],
        isPublic: true,
      },
    ]);
    console.log('✅ Created 4 portfolios');

    // ---------- ASSESSMENTS ----------
    // Simulate realistic assessment results
    const mkAssessment = (userId, correctMap, date) => {
      const categoryScores = {};
      const responses = [];
      let totalCorrect = 0;
      let totalQ = 0;

      questions.forEach((q, idx) => {
        const isCorrect = idx in correctMap ? correctMap[idx] : (idx % 3 === 0);
        const selected = isCorrect
          ? q.correctAnswer
          : q.options.find((o) => o !== q.correctAnswer);
        responses.push({
          questionId: q.id,
          question: q.question,
          selectedOption: selected,
          isCorrect,
          category: q.category,
        });
        totalQ += 1;
        if (isCorrect) totalCorrect += 1;
        if (!categoryScores[q.category]) categoryScores[q.category] = { score: 0, total: 0 };
        categoryScores[q.category].total += 1;
        if (isCorrect) categoryScores[q.category].score += 1;
      });

      const getLevel = (p) => (p >= 85 ? 'Excellent' : p >= 65 ? 'Good' : p >= 40 ? 'Average' : 'Poor');
      const skillScores = Object.entries(categoryScores).map(([category, { score, total }]) => {
        const percentage = Math.round((score / total) * 100);
        return { category, score, maxScore: total, percentage, level: getLevel(percentage) };
      });
      const overallPercentage = Math.round((totalCorrect / totalQ) * 100);

      const roleMap = {
        Technical: ['Software Engineer', 'Full Stack Developer', 'Backend Developer'],
        Aptitude: ['Data Analyst', 'Business Analyst', 'Product Manager'],
        Communication: ['Technical Writer', 'Project Manager'],
        'Problem Solving': ['AI/ML Engineer', 'Software Architect'],
        'Domain Knowledge': ['Data Scientist', 'Technology Consultant'],
      };
      const topCats = [...skillScores].sort((a, b) => b.percentage - a.percentage).slice(0, 2);
      const recommendedRoles = [...new Set(topCats.flatMap((s) => roleMap[s.category] || []))].slice(0, 6);

      return {
        userId,
        assessmentDate: date,
        responses,
        skillScores,
        overallScore: totalCorrect,
        overallPercentage,
        overallLevel: getLevel(overallPercentage),
        recommendedRoles,
        status: 'completed',
      };
    };

    // Correct answer patterns (deterministic pseudo-random ~70%, ~85%, ~50%)
    const pattern = (threshold) => (idx) => (idx * 7919 + 13) % 100 < threshold;

    await SkillAssessment.create([
      mkAssessment(student._id, Object.fromEntries(
        questions.map((_, i) => [i, pattern(73)(i)])
      ), daysAgo(14)),
      mkAssessment(student._id, Object.fromEntries(
        questions.map((_, i) => [i, pattern(60)(i)])
      ), daysAgo(60)),
      mkAssessment(priya._id, Object.fromEntries(
        questions.map((_, i) => [i, pattern(87)(i)])
      ), daysAgo(20)),
      mkAssessment(aarav._id, Object.fromEntries(
        questions.map((_, i) => [i, pattern(80)(i)])
      ), daysAgo(25)),
      mkAssessment(rohit._id, Object.fromEntries(
        questions.map((_, i) => [i, pattern(63)(i)])
      ), daysAgo(18)),
    ]);
    console.log('✅ Created 5 skill assessments');

    // ---------- NOTIFICATIONS ----------
    await Notification.create([
      { userId: student._id, title: 'Interview Scheduled', message: 'Your interview for Machine Learning Intern at TechCorp is scheduled. Check your application page for details.', type: 'interview_scheduled', isRead: false, createdAt: daysAgo(2) },
      { userId: student._id, title: 'Application Update', message: 'You have been shortlisted for Full Stack Developer (React + Node) at InnovateLabs!', type: 'application_update', isRead: false, createdAt: daysAgo(1) },
      { userId: student._id, title: 'New Job Match', message: 'A new AI Research Live Project matches your skill profile.', type: 'new_job', isRead: true, createdAt: daysAgo(8) },
      { userId: student._id, title: 'Assessment Completed', message: 'Your skill assessment is complete. Overall score: 73% — Good', type: 'assessment_complete', isRead: true, createdAt: daysAgo(14) },
      { userId: techcorp._id, title: 'New Application Received', message: 'Demo Student applied for Machine Learning Intern', type: 'application_update', isRead: false, createdAt: daysAgo(18) },
      { userId: techcorp._id, title: 'New Application Received', message: 'Priya Verma applied for Machine Learning Intern', type: 'application_update', isRead: true, createdAt: daysAgo(17) },
      { userId: faculty._id, title: 'Research Opportunity', message: 'TechCorp posted an industry research collaboration in Computer Vision — relevant to your research areas.', type: 'new_job', isRead: false, createdAt: daysAgo(6) },
    ]);
    console.log('✅ Created notifications');

    // ---------- UPDATE JOB APPLICANT COUNTS (virtuals handle this automatically) ----------
    console.log('\n🎉 Rich seed complete!');
    console.log('  Users: 8 (4 students, 2 industry, 1 admin, 1 academician)');
    console.log('  Jobs: 7 (5 internships/projects, 1 placement, 1 research)');
    console.log('  Applications: 16 across the full status lifecycle');
    console.log('  Portfolios: 4 (student + academician)');
    console.log('  Assessments: 5 results with skill scores & recommendations');
    console.log('\n  Login: student@demo.com / demo1234  (and industry@, admin@, faculty@, priya@, aarav@, rohit@, innovate@ — all demo1234)\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
};

seed();
