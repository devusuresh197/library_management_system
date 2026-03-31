# Library Management System

Full-stack library management system with:

- `frontend/`: React + Vite + Material UI
- `backend/`: Node.js + Express + MongoDB + JWT

## Admin rules

- Students can register and log in normally.
- Admin registration is not public.
- Exactly one admin account is bootstrapped from backend environment variables when MongoDB is empty.

## Run

1. Configure backend environment:

```bash
cd backend
copy .env.example .env
```

2. Install dependencies:

```bash
npm --prefix backend install
npm --prefix frontend install
```

3. Start MongoDB locally.

4. Run backend and frontend in separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

## Default admin

The first admin is created from `backend/.env`:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Default values in `.env.example` are:

- `admin@library.com`
- `admin123`
