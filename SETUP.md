# Guider - Job Portal Setup Guide

## Overview

Guider is a full-stack job portal application built with React (frontend) and Express.js (backend), with MongoDB for data storage.

## Architecture

- **Frontend**: React 18 + React Router + Tailwind CSS (Port 3000)
- **Backend**: Express.js + Mongoose + JWT (Port 5000)
- **Database**: MongoDB (Local or Atlas)

## Prerequisites

- Node.js v14 or higher
- npm or yarn
- MongoDB (local instance or MongoDB Atlas account)

## Installation & Setup

### Install Frontend Icon Library

The frontend uses `react-icons` for navigation and UI icons. Run:

```bash
cd client
npm install react-icons
```

### 1. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file with:
# MONGODB_URI=mongodb://127.0.0.1:27017/guider
# JWT_SECRET=your_secret_key_here

# Optional: Reset database (run once to fix E11000 errors)
node reset-db.js

# Start the server
npm start
```

Server will run on `http://localhost:5000`

The frontend now includes a sidebar navigation panel for logged‑in users; it uses icons from react‑icons to present Dashboard, Jobs, and Profile links. The React Router instance is configured with the `v7_relativeSplatPath` future flag to pre‑opt into upcoming v7 behavior.

### 2. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start the development server
npm start
```

Frontend will run on `http://localhost:3000`

## Database Options

### Local MongoDB

```bash
# Start MongoDB (macOS with Homebrew)
brew services start mongodb-community

# Verify connection
mongo --eval "db.serverStatus()"
```

### MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/guider?retryWrites=true&w=majority`
4. Add connection string to `.env` as `MONGODB_URI`

## Environment Variables

### Backend (.env in /server)

```
MONGODB_URI=mongodb://127.0.0.1:27017/guider
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Frontend

No .env needed - hardcoded API URL is `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user

  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "password": "password123",
    "role": "jobseeker" // or "recruiter"
  }
  ```

- `POST /api/auth/login` - Login with email or phone

  ```json
  {
    "emailOrPhone": "john@example.com or 1234567890",
    "password": "password123"
  }
  ```

- `POST /api/auth/verify-mfa` - Verify MFA code

  ```json
  {
    "userId": "user_id",
    "code": "123456"
  }
  ```

- `GET /api/auth/me` - Get current user (requires Bearer token)

### Profile

- `GET /api/profile/me` - Get user profile (requires Bearer token)
- `PUT /api/profile` - Update user profile (requires Bearer token)
  ```json
  {
    "title": "Senior Engineer",
    "bio": "Experienced developer...",
    "location": "San Francisco",
    "experience": [{"company": "...", "position": "...", "startDate": "...", ...}],
    "education": [{"school": "...", "degree": "...", "field": "...", ...}],
    "skills": ["JavaScript", "React", "Node.js"]
  }
  ```

### Dashboard & Applications

- `GET /api/applications/me` - List jobs the authenticated user has applied to (requires Bearer token)

Frontend route: `/dashboard` shows applications, invites, updates, and job news (placeholders).

### Jobs

- `GET /api/jobs` - List jobs (supports ?search, ?location, ?page, ?limit)
- `GET /api/jobs/:id` - Get job details
- `POST /api/applications/:jobId/apply` - Apply to job (requires Bearer token; user ID taken from token)

Recruiter-specific utility:

- `GET /api/users` - Search job seekers. Supports query params `name`, `skills` (comma-separated), `location`, `title`, `minYears` (minimum total experience in years).
- `POST /api/search/advanced-search` - Advanced candidate search with 30+ filter parameters: keyword, Boolean search (resume), experience range, industries, skills (mandatory/optional), programming languages, frameworks, tools, education (degree/specialization), salary range, notice period, work mode, relocation, activity status, and more. Returns paginated results with sorting (relevance, experience, salary, recent).
- `GET /api/search/search-filters` - Get aggregated filter metadata (skills, languages, degrees, locations, industries, companies) for populating UI dropdowns.
- `POST /api/search/save-search` - Save current search criteria with a name for quick re-run.
- `GET /api/search/saved-searches` - Retrieve recruiter's saved searches.

Recruiter-specific endpoints (requires authentication, recruiter role):

- `GET /api/jobs/my` - List jobs posted by the current recruiter
- `POST /api/jobs` - Create a new job posting; company will be inferred from the recruiter's profile (or provided in body)
- `GET /api/jobs/:id/applicants` - View applicants for a specific job (only the poster may call this)

Frontend routes:

- `/profile` - full profile overview for jobseekers and recruiters
- `/recruiter` - recruiter dashboard to post jobs and view your listings

## User Roles

### Job Seeker

- Register with email and phone
- Build profile: Add work experience, education, skills
- Search and apply for jobs
- Enable optional MFA (via email or SMS)

### Recruiter

- Register with company details
- Post job listings (dashboard form now supports company info and profile update)
- Search candidates by name, skills, title, or location
- View applicants and track applications
- Enable optional MFA

## Features

### Authentication

- Email and phone-based login
- Multi-factor authentication (MFA) - optional
- JWT tokens with 7-day expiration

### Job Seekers

- Create detailed profiles
- Add multiple work experiences
- Add educational background
- List professional skills
- Search jobs by title and location
- Apply to job postings

### Recruiters

- Register with company details
- Post job listings (form accepts optional company name/website and updates profile)
- Search job seekers by skills, title, name or location
- Manage job postings
- View applicants
- Track application status

### Security

- Password hashing with bcryptjs
- CORS protection
- JWT-based authentication
- Unique email and phone constraints

## Troubleshooting

### E11000 Duplicate Key Error

If you get "E11000 duplicate key" errors (often mentioning `userName_1`), it means an old index from a previous schema is still present in the database you are connecting to. This can happen if you switch databases (e.g. using `test` vs `guider`).

The server now automatically drops the legacy `userName_1` index on startup, but you can also clean the database manually by running:

```bash
cd server
# use the same MONGODB_URI that your server uses, e.g.:
MONGODB_URI=mongodb://127.0.0.1:27017/guider node reset-db.js
```

Resetting clears **all** data so use it with caution. After the index is removed you should be able to register recruiters without error.

### EADDRINUSE Port Already in Use

- Backend (5000): Kill process using: `lsof -ti:5000 | xargs kill -9`
- Frontend (3000): Kill process using: `lsof -ti:3000 | xargs kill -9`

### MongoDB Connection Refused

- Ensure MongoDB is running: `brew services start mongodb-community`
- Check connection string in `.env`

### CORS Errors

- Ensure frontend and backend are on correct ports (3000 and 5000)
- Check CORS whitelist in `/server/src/app.js`

### API Returns 500 Error

- Check backend console for detailed error
- Verify MongoDB connection
- Check .env variables are set correctly

## Recommended Development Workflow

1. Start MongoDB
2. Start backend: `cd server && npm start`
3. In new terminal, start frontend: `cd client && npm start`
4. Access app at http://localhost:3000

## File Structure

```
server/
├── src/
│   ├── app.js              (Express app setup)
│   ├── server.js           (HTTP server startup)
│   └── config/
│       └── db.js           (MongoDB connection)
├── middleware/
│   └── auth.js             (JWT verification)
├── models/
│   ├── User.js             (User schema with MFA & profiles)
│   ├── Job.js              (Job listing schema)
│   ├── Company.js          (Company schema)
│   └── Application.js      (Job application schema)
├── routes/
│   ├── auth.js             (Auth endpoints)
│   ├── profile.js          (Profile endpoints)
│   ├── jobs.js             (Job endpoints)
│   ├── companies.js        (Company endpoints)
│   └── applications.js     (Application endpoints)
├── reset-db.js             (DB cleanup script)
├── package.json
└── .env                    (Environment variables)

client/
├── src/
│   ├── App.js              (Main app with routes)
│   ├── index.js            (Entry point)
│   ├── index.css           (Tailwind directives)
│   ├── pages/
│   │   ├── Landing.js      (Home page with hero)
│   │   ├── JobList.js      (Job search & list)
│   │   ├── JobDetail.js    (Job details & apply)
│   │   ├── Login.js        (Login with email/phone + MFA)
│   │   ├── Register.js     (Registration form)
│   │   └── ProfileSetup.js (Multi-tab profile completion)
│   └── components/
│       └── Navbar.js       (Navigation bar)
├── public/
│   ├── index.html          (HTML template)
│   ├── manifest.json
│   └── robots.txt
├── tailwind.config.js      (Tailwind configuration)
├── package.json
└── .env (optional)
```

## Next Steps

1. Reset database if needed: `cd server && node reset-db.js`
2. Register a new account with email and phone
3. Complete your profile with experience, education, skills (or company information if you're a recruiter)
4. Search for jobs and apply
5. For recruiters: visit `/recruiter` to post job listings and manage your postings

## Support & Debugging

For detailed backend errors, check:

- Terminal where backend is running
- Network tab in browser DevTools (for API calls)

For detailed frontend errors, check:

- Browser console (F12 → Console tab)
- React DevTools extension

## Production Deployment

Before deploying to production:

1. Update API URL from localhost:5000 to your production domain
2. Set NODE_ENV=production in backend
3. Use MongoDB Atlas instead of local MongoDB
4. Set strong JWT_SECRET
5. Enable HTTPS
6. Configure CORS with actual domain
7. Set up proper environment variables on hosting platform

## License

This project is proprietary and confidential.

```bash
docker run -d -p 27017:27017 --name guider-mongo mongo:6.0
```

**Option C: MongoDB Atlas (Cloud)**

Create a free account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas), set up a cluster, and use the connection string in `.env`.

### 4. Start Backend Server

```bash
cd server
npm run dev
```

You should see:

```
Server running on port 5000
MongoDB connected
```

Check the health endpoint:

```bash
curl http://localhost:5000/health
```

## Frontend Setup

### 1. Install Dependencies

```bash
cd client
npm install
```

This installs Tailwind CSS and builds the utility classes.

### 2. Configure API Base URL (Optional)

By default, the frontend assumes the API is at `http://localhost:5000`. If running on a different port or host, update `axios` calls in:

- `client/src/pages/Login.js`
- `client/src/pages/Register.js`
- `client/src/pages/JobList.js`
- `client/src/pages/JobDetail.js`

Or create a `.env` in the client folder:

```
REACT_APP_API_URL=http://localhost:5000
```

### 3. Start Frontend Dev Server

```bash
cd client
npm start
```

The app will open at `http://localhost:3000`.

## Running Both Services

**Terminal 1 (Backend):**

```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**

```bash
cd client
npm start
```

## Troubleshooting

### "Cannot GET /api/auth/register" or 500 errors

- Ensure the **backend server is running** on port 5000.
- Check `curl http://localhost:5000/health` returns `{"status":"Server is running",...}`.
- Verify **MongoDB is connected** — look for "MongoDB connected" in server logs.
- Check `server/.env` has `MONGODB_URI` set.

### "Connection refused" when frontend tries to call backend

- Backend not running? Start it with `npm run dev` in the `server/` directory.
- Different port? Update the URL in frontend code or use `REACT_APP_API_URL`.

### "Cannot register / Login fails"

- Check server console for error messages starting with `[Auth Register Error]` or `[Auth Login Error]`.
- Ensure all required fields (name, email, password, role) are being sent.
- MongoDB connection issues? Verify MongoDB is running with `mongosh`.

### Tailwind CSS not loading

After `npm install`, the `postinstall` script should build Tailwind. If not:

```bash
cd client
npm run postinstall
```

Or manually:

```bash
npx tailwindcss -i ./src/index.css -o ./src/tailwind-output.css --minify
```

## Project Structure

```
Guider/
├─ server/                 # Express backend
│  ├─ .env
│  ├─ package.json
│  ├─ src/
│  │  ├─ app.js            # Express app
│  │  ├─ server.js         # HTTP server startup
│  │  └─ config/db.js
│  ├─ routes/              # API endpoints
│  │  ├─ auth.js
│  │  ├─ jobs.js
│  │  └─ ...
│  └─ models/              # MongoDB schemas
│     ├─ User.js
│     ├─ Job.js
│     └─ ...
│
└─ client/                 # React frontend
   ├─ package.json
   ├─ tailwind.config.js
   ├─ src/
   │  ├─ index.css         # Tailwind entry
   │  ├─ App.js
   │  ├─ components/
   │  └─ pages/
   │     ├─ Landing.js
   │     ├─ JobList.js
   │     ├─ Login.js
   │     ├─ Register.js
   │     └─ ...
   └─ public/
```

## Next Steps

1. **Test auth** — Register a user, then log in.
2. **Add jobs** — Populate the database with sample jobs or create a recruiter dashboard.
3. **Build more pages** — Company profiles, user profiles, applicant tracking, etc.
4. **Deploy** — Use Vercel (frontend) and Railway/Render/Heroku (backend).

For questions or issues, check server logs (`terminal with npm run dev`) and browser console (`F12` in Chrome).
