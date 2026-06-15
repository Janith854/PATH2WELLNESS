# 🏥 Path2Wellness  Hospital Management System

<div align="center">

![Path2Wellness](https://img.shields.io/badge/Path2Wellness-HMS-6366f1?style=for-the-badge&logo=heart&logoColor=white)
![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

**A full-stack Hospital Management System for Pregnancy Care & ENT Management**
*Connecting patients, doctors, and administrators seamlessly.*

</div>

---

## 📋 Overview

**Path2Wellness HMS** is a comprehensive, role-based Hospital Management System built with the MERN stack. It is designed to manage two specialized medical domains:

- 🤰 **Obstetrics / Pregnancy Care** — patient registration, antenatal logs, care plans, progress tracking & timelines
- 👂 **ENT (Ear, Nose & Throat) Management** — patient profiles, ENT logs, care plans, progress & treatment timelines

The system supports three distinct user roles — **Admin**, **Doctor**, and **Patient** — each with their own dashboard, features, and access controls.

---

## ✨ Key Features

### 👤 Role-Based Access Control
- Separate dashboards for Admin, Doctor, and Patient
- JWT-based authentication with bcrypt password hashing
- Protected routes with role-level guards

### 🩺 Doctor Portal
- **ENT Module** — manage ENT patients, log clinical visits, track treatment progress, view timelines
- **Obstetrics Module** — manage pregnancy patients, log antenatal visits, view progress & timelines
- Register new patients (ENT or Obstetrics)
- Schedule & view appointments
- Generate clinical reports

### 🧑‍⚕️ Patient Portal
- Create & manage appointments (standard and emergency)
- View scheduled and past appointments
- Emergency appointment request system

### 🛡️ Admin Portal
- Full user management (create, edit, activate/deactivate doctors and patients)
- System-wide oversight of all users
- **AI Insight Panel** — powered by Groq AI for intelligent admin analytics

### 📊 Reports & Analytics
- Doctor-generated patient reports
- Clinical log summaries
- Appointment history exports

---

## 🧑‍💻 Tech Stack

| Layer        | Technology                                              |
|--------------|---------------------------------------------------------|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Redux Toolkit |
| **Backend**  | Node.js, Express 5, ESM modules                        |
| **Database** | MongoDB Atlas, Mongoose 8                              |
| **Auth**     | JWT (`jsonwebtoken`), `bcryptjs`                       |
| **AI**       | Groq API (admin dashboard AI insights)                 |
| **State**    | Redux Toolkit, React Router v6                         |
| **HTTP**     | Axios                                                  |

---

## 🏗️ Project Structure

```
path2wellness_HMS/
│
├── backend/
│   ├── config/              # MongoDB Atlas connection
│   ├── controllers/         # Business logic for each feature
│   │   ├── multiAuthController.js     # Unified multi-role login
│   │   ├── adminController.js
│   │   ├── doctorController.js
│   │   ├── patientController.js
│   │   ├── appointmentController.js
│   │   ├── entController.js
│   │   ├── entLogController.js
│   │   ├── obstetricsController.js
│   │   ├── obstetricsLogController.js
│   │   ├── reportsController.js
│   │   ├── aiInteractionController.js
│   │   └── userManagementController.js
│   ├── middlewares/         # JWT auth & error handling
│   ├── models/              # Mongoose schemas
│   │   ├── Admin.js
│   │   ├── Doctor.js
│   │   ├── Patient.js
│   │   ├── Appointment.js
│   │   ├── EntPatient.js
│   │   ├── EntCarePlan.js
│   │   ├── ObstetricsPatient.js
│   │   ├── ObstetricsCarePlan.js
│   │   └── MasterPatient.js
│   ├── routes/              # Express API routers
│   ├── services/            # Groq AI service integration
│   ├── seedAdmin.js         # Database seeder for default users
│   ├── server.js            # App entry point (port 5000)
│   └── .env                 # Environment variables (not committed)
│
└── frontend_new/
    ├── src/
    │   ├── pages/
    │   │   ├── Authentication/    # Login page
    │   │   ├── Dashboard.tsx      # Main dashboard
    │   │   └── Apps/
    │   │       ├── Admin/         # AI Insight, user management
    │   │       ├── Doctors/       # ENT & Obstetrics doctor modules
    │   │       └── Patient/       # Patient appointment pages
    │   ├── components/            # Reusable UI components
    │   ├── services/              # Axios API service layer
    │   ├── store/                 # Redux slices (auth, theme)
    │   ├── router/                # React Router + route guards
    │   └── context/               # React context providers
    └── vite.config.ts
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+
- **npm**
- A **MongoDB Atlas** account with a cluster and connection string

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/path2wellness_HMS.git
cd path2wellness_HMS
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/path2wellness?retryWrites=true&w=majority
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/path2wellness?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
PORT=5000
NODE_ENV=development
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```bash
npm start
```

**Expected output:**
```
✅ Connected to MongoDB Atlas: cluster0.xxxxx.mongodb.net
📊 Database: path2wellness
🚀 Server running on port 5000
```

---

### 3. Seed Default Users *(First Time Only)*

```bash
node seedAdmin.js
```

This creates default login accounts in your MongoDB database.

---

### 4. Frontend Setup

Open a **new terminal**:

```bash
cd frontend_new
npm install --legacy-peer-deps
npm run dev
```

Frontend runs at → **http://localhost:5173**

---

## 🔐 Default Login Credentials

> Use these on the login page at **http://localhost:5173/auth/login**

| Role        | Email                        | Password      |
|-------------|------------------------------|---------------|
| **Admin**   | `admin@path2wellness.com`    | `admin123`    |
| **Doctor**  | `doctor@path2wellness.com`   | `doctor123`   |
| **Patient** | `patient@path2wellness.com`  | `patient123`  |

> ⚠️ The login form accepts **email address**, not username.

---

## ⚙️ Environment Variables

| Variable       | Description                                      |
|----------------|--------------------------------------------------|
| `MONGO_URI`    | MongoDB Atlas primary connection string          |
| `MONGODB_URI`  | Alias for MongoDB connection (used by seeder)    |
| `JWT_SECRET`   | Secret key for signing JWT tokens                |
| `PORT`         | Backend server port (default: `5000`)            |
| `NODE_ENV`     | `development` or `production`                    |
| `GROQ_API_KEY` | API key for Groq AI (admin insights feature)     |

---

## 🛠️ Development Commands

| Command              | Directory       | Purpose                            |
|----------------------|-----------------|------------------------------------|
| `npm start`          | `backend/`      | Start backend (production mode)    |
| `npm run dev`        | `backend/`      | Start backend with nodemon (dev)   |
| `node seedAdmin.js`  | `backend/`      | Seed default users into MongoDB    |
| `npm run dev`        | `frontend_new/` | Start Vite dev server              |
| `npm run build`      | `frontend_new/` | Build frontend for production      |

---

## 🌐 API Endpoints

| Method | Endpoint               | Description                    |
|--------|------------------------|--------------------------------|
| POST   | `/api/auth/login`      | Login (supports all roles)     |
| POST   | `/api/auth/register`   | Register a new user            |
| GET    | `/api/auth/me`         | Get current user profile       |
| GET    | `/api/patients`        | List all patients              |
| GET    | `/api/doctors`         | List all doctors               |
| GET    | `/api/appointments`    | List appointments              |
| POST   | `/api/appointments`    | Create an appointment          |
| GET    | `/api/ent`             | ENT patient logs               |
| GET    | `/api/obstetrics`      | Obstetrics patient logs        |
| GET    | `/api/reports`         | Generate clinical reports      |
| POST   | `/api/ai-insight`      | Groq AI admin insight query    |
| GET    | `/api/users`           | User management (admin only)   |

---

## 🐛 Troubleshooting

### ❌ "Invalid credentials" on login
Run the seeder to create default users in your new database:
```bash
cd backend
node seedAdmin.js
```

### ❌ Frontend can't reach backend (Network Error)
Make sure the backend is running on port **5000** and the frontend on **5173**.

### ❌ MongoDB connection error
- Check `MONGO_URI` in `backend/.env`
- In MongoDB Atlas → Network Access → Add IP `0.0.0.0/0` (Allow from anywhere)

### ❌ `npm install` fails in frontend
```bash
npm install --legacy-peer-deps
```

### ❌ Port already in use

```powershell
# Windows — find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

## 📄 License

This project is for educational and demonstration purposes.

---

<div align="center">

Built with ❤️ by the **Path2Wellness Team**
*Your Journey to Health*

</div>


---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm
- A MongoDB Atlas account (connection string in `.env`)

---

### 1. Clone & Navigate

```powershell
cd path2wellness_HMS
```

---

### 2. Backend Setup

```powershell
cd backend
npm install
npm start
```

**Expected output:**
```
✅ Connected to MongoDB Atlas: cluster0.swvs9lq.mongodb.net
📊 Database: path2wellness
🚀 Server running on port 5000
```

Backend health check → open: `http://localhost:5000/`

---

### 3. Seed Test Users (First Time Only)

Run this once to create default login accounts:

```powershell
cd backend
node seedAdmin.js
```

---

### 4. Frontend Setup

Open a **new terminal**:

```powershell
cd frontend_new
npm install
npm run dev
```

Frontend runs at → `http://localhost:5173`

---

## 🔐 Default Login Credentials

> Use these on the login page at **http://localhost:5173**

| Role    | Email                          | Password     |
|---------|--------------------------------|--------------|
| Admin   | `admin@path2wellness.com`      | `admin123`   |
| Doctor  | `doctor@path2wellness.com`     | `doctor123`  |
| Patient | `patient@path2wellness.com`    | `patient123` |

> **Note:** The login form accepts **email**, not username.

---

## 🛠️ Development Commands

| Command | Directory | Purpose |
|---------|-----------|---------|
| `npm start` | `backend/` | Start backend (production) |
| `npm run dev` | `backend/` | Start backend with nodemon (hot reload) |
| `npm run dev` | `frontend_new/` | Start Vite dev server |
| `node seedAdmin.js` | `backend/` | Seed default users into MongoDB |

---

## 🏗️ Project Structure

```
path2wellness_HMS/
├── backend/
│   ├── config/         # MongoDB connection
│   ├── controllers/    # Route logic
│   ├── middlewares/    # Auth, error handling
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routers
│   ├── services/       # External services (Groq AI)
│   ├── .env            # Environment variables
│   └── server.js       # Entry point (port 5000)
│
└── frontend_new/
    ├── src/
    │   ├── components/ # Reusable UI components
    │   ├── pages/      # Route-level pages
    │   ├── services/   # Axios API calls
    │   ├── store/      # Redux state (auth, theme)
    │   └── router/     # React Router config
    └── vite.config.ts
```

---

## ⚙️ Environment Variables (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `PORT` | Backend port (default: `5000`) |
| `NODE_ENV` | `development` or `production` |
| `GROQ_API_KEY` | API key for Groq AI insight feature |

---

## 🐛 Troubleshooting

### ❌ "Invalid credentials" on login
→ Run `node seedAdmin.js` in the `backend/` folder to create test users.

### ❌ Frontend can't reach backend (Network Error)
→ Make sure backend is running on port **5000** and frontend on **5173**.

### ❌ MongoDB connection error
→ Check your `MONGO_URI` in `backend/.env`. Make sure your IP is whitelisted in MongoDB Atlas.

### ❌ `npm install` fails in frontend
→ This project uses `legacy-peer-deps=true` (set in `frontend_new/.npmrc`). If it still fails, run:
```powershell
npm install --legacy-peer-deps
```

### ❌ Port already in use
```powershell
# Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

## 🧑‍💻 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Redux Toolkit |
| Backend | Node.js, Express 5, ESM modules |
| Database | MongoDB Atlas, Mongoose 8 |
| Auth | JWT (jsonwebtoken), bcryptjs |
| AI | Groq API (admin dashboard insights) |
