# TaskFlow - Modern Task Management SaaS 🚀

[![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-61DAFB?style=for-the-badge&logo=react&logoColor=white)](./frontend)
[![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](./backend)
[![Database](https://img.shields.io/badge/Database-PostgreSQL%20%2B%20Prisma-2D3748?style=for-the-badge&logo=postgresql&logoColor=white)](./backend/prisma)
[![UI](https://img.shields.io/badge/UI-Dark%20Premium%20SaaS-111827?style=for-the-badge)](./frontend/src)

TaskFlow is a full-stack productivity app to manage projects and tasks with a premium dark SaaS interface.

---

## Why TaskFlow? ✨

- 🔐 Secure JWT authentication
- 🗂️ Project workspace with clean structure
- ✅ Task lifecycle management (`todo`, `in_progress`, `done`)
- 🎨 Modern reusable UI system (`Button`, `Card`, `Input`, `Badge`, `Modal`)
- 🧩 Scalable architecture (services, hooks, context, typed models)

---

## Product Preview 👀

### Main Features 🌟
- 🔑 Auth: register / login / logout
- 📁 Projects: create / list / read / update / delete
- 📝 Tasks: create / update status and priority / delete
- 💫 Polished UX: loading states, empty states, confirmation modals

### Design Direction 🎯
- 🌙 Dark mode by default
- 🫧 Layered backgrounds, glass-like cards, soft shadows
- 📐 Consistent spacing, typography, and visual hierarchy

---

## Tech Stack 🛠️

### Frontend (`/frontend`) ⚛️
- React + TypeScript + Vite
- Tailwind CSS
- React Router
- Axios
- Lucide icons

### Backend (`/backend`) 🧠
- Node.js + Express + TypeScript
- Prisma ORM
- PostgreSQL
- JWT (`jsonwebtoken`)
- Password hashing (`bcrypt`)

---

## Project Structure 🗺️

```txt
Gestionnaire de tâches/
|- backend/
|  |- prisma/
|  |- src/
|  |  |- controllers/
|  |  |- middlewares/
|  |  |- repos/
|  |  |- routes/
|  |  |- services/
|  |  `- utils/
|  `- package.json
|- frontend/
|  |- src/
|  |  |- components/
|  |  |- context/
|  |  |- hooks/
|  |  |- pages/
|  |  |- router/
|  |  |- services/
|  |  `- types/
|  `- package.json
`- README.md
```

---

## Quick Start ⚡

### 1) Prerequisites 📋

- Node.js 20+
- npm 10+
- PostgreSQL

### 2) Install dependencies 📦

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3) Environment setup 🔧

#### Backend: `backend/.env`

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/DBNAME?schema=public"
JWT_SECRET="YOUR_SUPER_SECRET_KEY_MIN_32_CHARS"
PORT=4545
```

#### Frontend: `frontend/.env`

Copy from `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:4545
```

### 4) Database setup (Prisma) 🗄️

```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

### 5) Run the app ▶️

Terminal 1 (backend):

```bash
cd backend
npm start
```

Terminal 2 (frontend):

```bash
cd frontend
npm run dev
```

App URLs 🌐:
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:4545](http://localhost:4545)

---

## Available Scripts 📜

### Backend 🖥️
- `npm start` -> run API server with `tsx`

### Frontend 💻
- `npm run dev` -> start Vite dev server
- `npm run build` -> production build (`tsc -b && vite build`)
- `npm run preview` -> preview production build
- `npm run lint` -> run ESLint

---

## API Endpoints 🔌

### Auth 🔐
- `POST /auth/register`
- `POST /auth/login`

### Projects (protected) 📁
- `GET /me/projects`
- `GET /me/project/:id`
- `POST /me/project`
- `PUT /me/project/:id`
- `DELETE /me/project/:id`

### Tasks (protected) ✅
- `POST /me/project/:projectId/task`
- `PUT /me/task/:id`
- `DELETE /me/task/:id`

---

## Security Highlights 🛡️

- Password hashing with `bcrypt`
- JWT verification middleware on protected routes
- Basic HTTP security headers
- Request size limit and basic rate limiting
- Input validation in controllers/services

---

## Troubleshooting 🧯

- **Frontend cannot reach API**  
  Check `VITE_API_URL` and make sure backend is running.

- **JWT errors**  
  Ensure `JWT_SECRET` is defined and long enough.

- **Prisma / DB errors**  
  Verify `DATABASE_URL`, then run:
  - `npx prisma generate`
  - `npx prisma migrate dev`

- **Port conflict**  
  Change `PORT` in backend `.env` and update frontend `VITE_API_URL`.

---

## Roadmap 🛣️

- [ ] Add tests (unit + integration)
- [ ] Add CI pipeline
- [ ] Add role-based permissions
- [ ] Add deployment guide (Vercel + Railway/Render)

---

## Author 👤

Built as a modern full-stack learning and portfolio project.
