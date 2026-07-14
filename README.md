# Online Student Voting System

A complete college voting system built with React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, and Prisma.

## Features

- Student voting by unique Student ID only.
- Backend-enforced duplicate vote prevention with a unique vote constraint.
- Admin login with hashed passwords and JWT sessions.
- Candidate create, edit, and delete workflows.
- Student ID create, delete, and CSV import workflows.
- Open voting, close voting, and reset voting controls.
- Live admin results with total votes, winner, candidate percentages, voters, and CSV export.
- Light mode, dark mode, responsive layouts, loading states, alerts, and confirmation dialogs.

## Project Structure

```text
frontend/
  React + Vite + Tailwind app

backend/
  Express API + Prisma ORM + PostgreSQL schema
```

## Requirements

- Node.js 20+
- PostgreSQL 14+
- npm

## Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run seed
npm run dev
```

The backend runs on `http://localhost:5000` by default.

Important environment variables:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/student_voting?schema=public"
PORT=5000
JWT_SECRET="replace-with-a-long-random-secret"
FRONTEND_URL="http://localhost:5173"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="ChangeMe123!"
```

CSV import accepts headers such as:

```csv
studentId,name,department,year
STU-1001,Aarav Mehta,Computer Science,2
```

## Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

## Core API Routes

- `POST /api/auth/login`
- `GET /api/election/status`
- `POST /api/vote/verify`
- `POST /api/vote/cast`
- `GET /api/candidates`
- `GET /api/admin/results`
- `GET /api/admin/results/export`
- `POST /api/admin/candidates`
- `PUT /api/admin/candidates/:id`
- `DELETE /api/admin/candidates/:id`
- `POST /api/admin/students`
- `DELETE /api/admin/students/:studentId`
- `POST /api/admin/students/import`
- `POST /api/admin/election/open`
- `POST /api/admin/election/close`
- `POST /api/admin/election/reset`

Admin routes require `Authorization: Bearer <token>`.

## Deployment

Frontend on Vercel:

- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_URL` to your deployed backend URL plus `/api`

Backend on Render or Railway:

- Root directory: `backend`
- Build command: `npm install && npm run prisma:generate && npm run prisma:deploy`
- Start command: `npm start`
- Set `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD`
- Run `npm run seed` once after provisioning the database to create the initial admin

## Security Notes

- Passwords are only used for admins and are stored with bcrypt hashing.
- Student voting never relies on frontend checks.
- The `Vote.studentId` column is unique, so one student database record can create only one vote.
- Vote writes run inside a Prisma transaction.
- Database credentials and JWT secrets stay in environment variables.
