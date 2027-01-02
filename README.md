# TeamSync — Full-Stack Enterprise Workforce & Team Operations Platform

TeamSync is a full-stack **MERN + Socket.io** internal workspace management platform built with role-based access control (**Admin** and **Employee** portals), real-time messaging, task & Kanban management, department administration, attendance tracking, document sharing, and event-driven notifications.

---

## Core Features

- **Role-Based Auth & Security:** HTTP-only JWT cookie sessions (`accessToken` + rotating `refreshToken`), admin-provisioned accounts, Change Password with session rotation, `helmet` headers, and rate-limited login protection.
- **Dashboard & Analytics:** Real-time employee counts, task completion metrics, and recent deliverables tailored by role.
- **Employees Directory (Admin):** Full CRUD, debounced search, role/department/status filtering, server-side pagination, OWASP-safe chunked CSV export, and self-delete/self-deactivate safeguards.
- **Departments Management (Admin):** Full CRUD with manager assignment, member management, search/sorting, and populated views.
- **Tasks & Kanban Board:** List and Kanban board views, task creation/reassignment, analytics, and live status updates (employees view and update their own assigned tasks via **My Tasks**).
- **Attendance & Shift Tracking:** Daily Check-In / Check-Out with live shift timer, automatic late/half-day detection, monthly summaries, and an Admin **Team Attendance Overview**.
- **Real-Time Team Chats (Socket.io):** Cookie-authenticated WebSockets with 1-to-1 Direct Messages, Group Chats, live online presence, and typing indicators.
- **Event-Driven Notifications:** Automatic preference-aware notifications on task assignments, status updates, department changes, and new team members with a live TopNav unread badge.
- **Documents Vault:** Role-aware file uploads (PDF, Word, Excel, CSV, Slides, Images up to 10MB), auto-categorization, authenticated downloads, and `Team` vs `Admin Only` visibility.
- **Global Workspace Search (`Ctrl+K`):** Debounced, role-scoped instant search across tasks, employees, departments, and documents.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 7, Tailwind CSS v4, Redux Toolkit, TanStack React Query v5, React Router, React Hook Form, Socket.io Client, Lucide Icons |
| **Backend** | Node.js, Express 5, MongoDB & Mongoose 9, Socket.io, JWT + bcrypt, Multer, ImageKit, Helmet, Express Rate Limit, Swagger / OpenAPI |

---

## Project Structure

```text
team-sync/
├── client/          # React + Vite frontend
│   └── vercel.json  # SPA rewrite config for Vercel
├── server/          # Express + Mongoose + Socket.io backend
│   ├── scripts/     # seedAdmin.js & seedDemo.js CLI scripts
│   └── src/         # routes, controllers, services, models, middlewares, socket
└── README.md
```

---

## Local Setup

### 1. Install Dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### 2. Configure Environment Variables
Create `server/.env`:
```env
PORT=4000
NODE_ENV=development
MONGO_URL=mongodb+srv://<user>:<password>@<cluster>/teamsync?retryWrites=true&w=majority
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
CLIENT_URL=http://localhost:5173

# Optional (for profile avatar upload)
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_END=
```

*(Optional)* Create `client/.env`:
```env
VITE_API_URL=http://localhost:4000/api
```

### 3. Seed First Admin & Optional Demo Data
```bash
cd server
npm run seed:admin -- --name "Admin" --email "admin@teamsync.com" --password "YourPassword123"
npm run seed:demo
```

### 4. Run Locally
```bash
# Terminal 1 (Backend — http://localhost:4000, Docs — /api-docs)
cd server && npm run dev

# Terminal 2 (Frontend — http://localhost:5173)
cd client && npm run dev
```

---

## Production Deployment (Render + Vercel)

1. **Backend on Render:**
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Health Check Path: `/api/health`
   - Env Vars: `NODE_ENV=production`, `MONGO_URL`, `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`, `CLIENT_URL=https://your-app.vercel.app` (plus optional `IMAGEKIT_*`).
2. **Frontend on Vercel:**
   - Root Directory: `client`
   - Framework Preset: `Vite` (`vercel.json` handles SPA routing)
   - Env Var: `VITE_API_URL=https://your-backend.onrender.com/api`
