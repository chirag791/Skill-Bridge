# Skill Bridge — Academia Industry Collaboration Platform

> An Intelligent Academia–Industry Collaboration and Career Development Platform

**B.Tech Project | Computer Science Engineering (AI & ML)**
Panipat Institute of Engineering & Technology, Samalkha, Panipat

| Team Member | Roll No. | Role |
|---|---|---|
| Chirag Saini | 28240690 | Backend — REST APIs, DB design, Skill Assessment & Recommendation Engine |
| Bhavya | 28240366 | Frontend — Role-based dashboards, UI/UX, Internship & Placement module |
| Satnam | 28252039 | Integration, Analytics Dashboard, Testing, Deployment |

**Supervisor:** Asst. Prof. (Dr.) Deepak Singla, CSE AI & ML

---

## About the Project

Skill Bridge is a centralized web-based platform that connects **Students**, **Academicians**, **Industry Partners**, and **Institution Administrators** under one digital ecosystem. It addresses the persistent gap between academic learning and industry expectations through:

- **Skill Assessment** — Structured questionnaires across 5 categories with automated scoring
- **Skill Mapping & Recommendations** — Matching student profiles to suitable roles and opportunities
- **Internship & Placement Module** — Posting, discovery, and application lifecycle tracking
- **Digital Portfolio** — Verified showcase of projects, certifications, and achievements
- **Analytics Dashboard** — Institution-wide placement and skill gap insights

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Recharts, Tailwind CSS |
| Backend | Node.js 18+, Express.js |
| Database | MongoDB (via Mongoose) |
| Auth | JWT (JSON Web Tokens) with RBAC |
| API Testing | Postman |
| Version Control | Git / GitHub |

---

## Prerequisites

Install these before running the project:

1. **Node.js** v18 or higher — https://nodejs.org
2. **MongoDB Community** v6+ — https://www.mongodb.com/try/download/community
3. **Git** — https://git-scm.com

---

## Setup & Run Instructions

### Step 1 — Install MongoDB

Download and install MongoDB Community Edition. Start the MongoDB service:

```bash
# Windows (run as Administrator):
net start MongoDB

# Or start manually:
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"
```

### Step 2 — Set up the Backend

```bash
# Navigate to backend folder
cd "C:\Skill Bridge\backend"

# Install dependencies
npm install

# The .env file is already configured. If needed, edit it:
# MONGO_URI=mongodb://localhost:27017/skillbridge
# JWT_SECRET=skill_bridge_super_secret_key_2024_change_in_production
# PORT=5000

# (Optional) Seed demo accounts
node seed.js

# Start the backend server
npm run dev
```

The API server starts at: **http://localhost:5000**

### Step 3 — Set up the Frontend

Open a **new terminal window**:

```bash
# Navigate to frontend folder
cd "C:\Skill Bridge\frontend"

# Install dependencies
npm install

# Start the React app
npm start
```

The app opens at: **http://localhost:3000**

---

## Demo Accounts

After running `node seed.js` in the backend folder, these accounts are ready to use. You can also click the demo buttons on the login page:

| Email | Password | Role |
|---|---|---|
| student@demo.com | demo1234 | Student |
| industry@demo.com | demo1234 | Industry Partner |
| admin@demo.com | demo1234 | Institution Admin |
| faculty@demo.com | demo1234 | Academician |

---

## Project Structure

```
Skill Bridge/
├── backend/
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── data/
│   │   └── questions.js            # 30 assessment questions (5 categories)
│   ├── middleware/
│   │   └── auth.js                 # JWT protect + RBAC authorize
│   ├── models/
│   │   ├── User.js                 # User schema (all 4 roles)
│   │   ├── Job.js                  # Job/Internship postings
│   │   ├── Application.js          # Application with status lifecycle
│   │   ├── SkillAssessment.js      # Assessment results & scores
│   │   ├── Portfolio.js            # Digital portfolio (projects, certs, achievements)
│   │   └── Notification.js         # In-app notifications
│   ├── routes/
│   │   ├── auth.js                 # Register, Login, Profile
│   │   ├── jobs.js                 # Job CRUD + filters
│   │   ├── applications.js         # Apply, track, update status
│   │   ├── assessment.js           # Questions, submit, results
│   │   ├── portfolio.js            # Portfolio CRUD
│   │   ├── analytics.js            # Admin/Industry/Student analytics
│   │   ├── notifications.js        # Notifications
│   │   └── users.js                # Admin user management
│   ├── .env                        # Environment variables (pre-configured)
│   ├── package.json
│   ├── seed.js                     # Demo data seeder
│   └── server.js                   # Express app entry point
│
└── frontend/
    ├── public/
    │   └── index.html              # Tailwind CSS CDN + fonts
    └── src/
        ├── api/
        │   └── axios.js            # Axios instance with interceptors
        ├── components/
        │   ├── LoadingSpinner.js
        │   ├── Modal.js
        │   ├── Navbar.js
        │   ├── ProtectedRoute.js
        │   ├── Sidebar.js
        │   └── Toast.js
        ├── context/
        │   └── AuthContext.js      # Auth state (JWT + user)
        ├── layouts/
        │   ├── StudentLayout.js
        │   ├── IndustryLayout.js
        │   ├── AcademicianLayout.js
        │   └── AdminLayout.js
        ├── pages/
        │   ├── auth/
        │   │   ├── Login.js
        │   │   └── Register.js
        │   ├── student/
        │   │   ├── Dashboard.js
        │   │   ├── SkillAssessment.js
        │   │   ├── Jobs.js
        │   │   ├── Applications.js
        │   │   ├── Portfolio.js
        │   │   └── Notifications.js
        │   ├── industry/
        │   │   ├── Dashboard.js
        │   │   ├── PostJob.js
        │   │   ├── MyPostings.js
        │   │   ├── ApplicationsReceived.js
        │   │   └── Analytics.js
        │   ├── academician/
        │   │   ├── Dashboard.js
        │   │   ├── Opportunities.js
        │   │   └── FDPPrograms.js
        │   ├── admin/
        │   │   ├── Dashboard.js
        │   │   ├── ManageUsers.js
        │   │   └── AllJobs.js
        │   └── public/
        │       └── PublicPortfolio.js
        ├── App.js                  # Routes
        └── index.js                # Entry point
```

---

## Features at a Glance

### Student Dashboard
- Profile completeness tracker
- Skill assessment (30 questions, 5 categories, 30-min timer)
- Radar chart skill profile visualization
- Browse & apply for internships/placements
- Track applications with status updates
- Digital portfolio (projects, certifications, achievements)
- Shareable public portfolio URL

### Industry Dashboard
- Post internship/placement/research/live project opportunities
- Multi-step job posting form
- Manage applications — shortlist, schedule interviews, select/reject
- Application funnel analytics

### Academician Dashboard
- Browse research and collaboration opportunities
- FDP program listings
- Digital portfolio management (same as student)

### Admin Dashboard
- Platform-wide stats (users, jobs, applications, assessments)
- Application trend charts (line chart, 6 months)
- User distribution pie chart
- Top recruiting companies
- Skill gap analysis
- User management (activate/deactivate accounts)

---

## API Endpoints Summary

| Endpoint | Method | Description |
|---|---|---|
| /api/auth/register | POST | Register new user |
| /api/auth/login | POST | Login, returns JWT |
| /api/auth/me | GET | Get current user |
| /api/jobs | GET | List all active jobs (filterable) |
| /api/jobs | POST | Post new job (industry only) |
| /api/applications | POST | Apply to a job (student) |
| /api/applications/my | GET | My applications (student) |
| /api/applications/:id/status | PUT | Update status (industry) |
| /api/assessment/questions | GET | Get 30 questions |
| /api/assessment/submit | POST | Submit & get scored results |
| /api/portfolio/my | GET | Get own portfolio |
| /api/portfolio/project | POST | Add project |
| /api/analytics/admin/overview | GET | Admin stats |
| /api/notifications | GET | Get notifications |

---

## References

1. NASSCOM–McKinsey, "India's Talent Landscape and Skill Gap Report"
2. National Employability Report for Engineers — India Skills Report
3. React Documentation — https://react.dev
4. Node.js Documentation — https://nodejs.org/en/docs
5. MongoDB Manual — https://www.mongodb.com/docs/
6. AICTE Internship Policy and Guidelines for Technical Institutions
7. UGC Guidelines for Industry–Academia Partnership

---

*Submitted in partial fulfillment for the award of Bachelor of Technology*
*Panipat Institute of Engineering & Technology — 2025*
