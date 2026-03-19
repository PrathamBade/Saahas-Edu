<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=threedotjs&logoColor=white" />
</p>

<h1 align="center">🧠 SaahasEdu — Inclusive Learning Platform</h1>

<p align="center">
  <strong>AI-powered adaptive education for learners with diverse abilities</strong><br/>
  No barriers. No limits. Just speed and courage.
</p>

---

## 📖 Overview

**SaahasEdu** (meaning *courage* in Hindi) is a full-stack inclusive education platform that uses **real-time AI behaviour analysis** to automatically detect and accommodate learning disabilities — ADHD, Dyslexia, Motor impairments, and Anxiety. The platform dynamically adjusts its UI, extends test timers, and activates assistive features without the learner needing to self-identify.

---

## ✨ Key Features

### 🤖 AI Behaviour Engine
- **Real-time behaviour analysis** using TensorFlow.js + MediaPipe for gaze tracking, face detection, and mouse pattern analysis
- **Automatic disability detection** — ADHD, Dyslexia, Motor difficulties, and Anxiety — with live confidence scores
- **Adaptive test timer** — backend engine extends exam time when stress signals (idle time, gaze away, tab switches) exceed thresholds

### ♿ Accessibility Hub (Global Sidebar)
- **ADHD Focus Mode** — line-traversal reading guide with blurred overlay bands  
- **Dyslexia Font Mode** — Atkinson Hyperlegible font, increased letter/word spacing  
- **Motor Assist** — click-magnet snapping to nearest interactive element, enlarged touch targets (44px min)
- **Anxiety Support** — breathing exercises, mood tracking, and mental health resources
- **Visual Settings** — high contrast, dark mode, colour overlay
- **Narrator** — hover-to-read text-to-speech via Web Speech API
- **Adjustable text size** (14px–28px range)

### 📚 Course System
- Video-based courses with subjects: **English**, **Mathematics**, **Science**
- Interactive video player with transcript support
- Course progress tracking

### 📝 Adaptive Testing
- Timed assessments with multiple question types
- **Behaviour tracking** during tests (gaze, idle, tab switches)
- **Adaptive engine** auto-extends time based on real-time stress signals
- Detailed results page with score breakdown

### 🧘 Mental Health & Wellbeing
- **Mood check-in tracker** with daily logging
- **Breathing exercises** (guided UI)
- **Behaviour insight panel** with AI-generated observations
- **Mental health dashboard** with resource cards

### 📓 Reflection Journal
- Personal journaling space for students

### 🎮 Gamified Learning
- **InclusiveLearn** — interactive learning games (69KB+ component)

### 🔤 Braille Training
- Braille display, input, and haptic trainer components
- Full interactive Braille learning module

### 🤟 Sign Language
- Sign language learning with camera-based interaction (SignCamera, SignDisplay)

### 📊 Student Dashboard
- Stats widgets (streak, quiz scores, hours learned)
- Activity feed & progress cards
- Course enrollment overview

---

## 🏗 Architecture

```
Saahas-Edu_V2/
├── Frontend/                   # React 19 + Vite + TailwindCSS 4
│   ├── src/
│   │   ├── pages/              # 13 page components
│   │   │   ├── LandingPage     # Three.js animated hero + course grid
│   │   │   ├── HomePage        # Authenticated home
│   │   │   ├── CoursePage      # Course catalog
│   │   │   ├── VideoPlayerPage # Video player with transcripts
│   │   │   ├── TestPage        # Adaptive testing interface
│   │   │   ├── Results         # Test results & analytics
│   │   │   ├── JournalPage     # Reflection journal
│   │   │   ├── BraillePage     # Braille learning
│   │   │   ├── SignLanguagePage # Sign language module
│   │   │   ├── MentalHealthPage# Mental health dashboard
│   │   │   └── StudentDashboardPage
│   │   ├── components/
│   │   │   ├── AccessibilitySidebar  # Global AI-powered a11y panel
│   │   │   ├── BehaviorTracker       # Test behaviour monitoring
│   │   │   ├── braille/              # Braille trainer components
│   │   │   ├── signlanguage/         # Sign language components
│   │   │   ├── mentalheath/          # Mental health components
│   │   │   ├── dashboard/            # Dashboard widgets
│   │   │   ├── game/                 # InclusiveLearn game
│   │   │   └── auth/                 # AuthGuard, GuestGuard
│   │   ├── hooks/
│   │   │   ├── useBehaviourAi        # Core AI behaviour engine
│   │   │   ├── useGazeTracking       # Eye gaze detection
│   │   │   ├── useAdhdMouseDetection # ADHD mouse pattern analysis
│   │   │   └── useInactivityTracking # Idle detection
│   │   ├── context/            # AuthContext, AccessibilityContext
│   │   ├── data/               # CourseData, questions
│   │   ├── api/                # API client utilities
│   │   └── services/           # Service layer
│   └── vite.config.js
│
├── backend/                    # Express 5 + MongoDB (Mongoose 8)
│   ├── server.js               # Entry point, route registration
│   ├── models/
│   │   ├── User.js             # User with auth (bcrypt + JWT)
│   │   ├── Course.js           # Course schema
│   │   ├── TestSession.js      # Test session with behaviour data
│   │   ├── Questions.js        # Question bank
│   │   ├── MoodCheckin.js      # Daily mood logs
│   │   └── BehaviorLog.js      # Behaviour event logs
│   ├── routes/                 # 7 route modules
│   ├── controllers/            # Behaviour & test controllers
│   ├── services/
│   │   └── adaptiveEngine.js   # Stress-based timer extension logic
│   └── middleware/
│       └── auth.js             # JWT authentication middleware
│
└── package.json                # Monorepo scripts (concurrently)
```

---

## 🛠 Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, Vite 7, TailwindCSS 4, Framer Motion, Three.js |
| **AI/ML** | TensorFlow.js, MediaPipe Face Mesh, BlazeFace |
| **Backend** | Express 5, Node.js (ESM) |
| **Database** | MongoDB Atlas, Mongoose 8 |
| **Auth** | JWT, bcryptjs |
| **Icons** | Font Awesome, Lucide React |
| **HTTP Client** | Axios |
| **Routing** | React Router DOM 7 |
| **Deployment** | Vercel (Frontend) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- **MongoDB Atlas** account (or local MongoDB instance)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/SaahasEdu.git
cd SaahasEdu/Saahas-Edu_V2

# Install all dependencies (frontend + backend)
npm run install:all
```

### Environment Variables

Create `.env` files in both `Frontend/` and `backend/` directories:

**`backend/.env`**
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/saahas
JWT_SECRET=your_jwt_secret
PORT=5000
```

**`Frontend/.env`**
```env
VITE_API_URL=http://localhost:5000/api
```

### Running the App

```bash
# Start both frontend & backend concurrently
npm run dev

# Or start individually:
npm run frontend   # Vite dev server (default: http://localhost:5173)
npm run backend    # Express server (default: http://localhost:5000)
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/users/register` | User registration |
| `POST` | `/api/users/login` | User authentication |
| `GET` | `/api/courses` | Fetch courses |
| `POST` | `/api/tests/start` | Start a test session |
| `POST` | `/api/tests/answer` | Submit an answer |
| `POST` | `/api/tests/submit` | Submit completed test |
| `POST` | `/api/behavior` | Log behaviour events |
| `POST` | `/api/mood` | Log mood check-in |
| `GET` | `/api/dashboard` | Fetch dashboard stats |
| `GET` | `/api/students` | Fetch student data |
| `GET` | `/api/health` | Health check |

---

## 🧪 How the AI Works

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (Client)                     │
│                                                         │
│  useBehaviourAi ──► Monitors:                          │
│    ├── useGazeTracking (MediaPipe Face Mesh)            │
│    ├── useAdhdMouseDetection (mouse movement patterns)  │
│    └── useInactivityTracking (idle time detection)      │
│                                                         │
│  Detects: ADHD │ Dyslexia │ Motor │ Anxiety            │
│       ↓                                                 │
│  AccessibilitySidebar auto-enables features             │
│       ↓                                                 │
│  BehaviorTracker logs events → POST /api/behavior       │
└─────────────────────────┬───────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                   Backend (Server)                      │
│                                                         │
│  behaviorController → adaptiveEngine.analyzeAndAdjust() │
│    ├── Counts stress signals (idle, gaze away, etc.)    │
│    ├── If signals ≥ 5 → extends timer by 15 seconds    │
│    └── Max 3 adjustments per session                    │
└─────────────────────────────────────────────────────────┘
```

---

## 🌐 Deployment

The frontend is configured for **Vercel** deployment with SPA routing support via `vercel.json`. The backend can be deployed to any Node.js hosting provider (Render, Railway, etc.).

---

## 📄 License

This project is developed for educational purposes.

---

<p align="center">
  <strong>Built with ❤️ for Universal Access</strong><br/>
  <em>Saahas — Because every learner deserves courage.</em>
</p>
