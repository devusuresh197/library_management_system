# Library Management System Frontend

React frontend for the library management system. It consumes the Express + MongoDB backend API.

## Features

- Student registration and student/admin login flows
- Role-based dashboards
- Book catalog with search and filters
- Borrow request and reservation flow
- Admin book management
- Admin request approvals and issuing
- Frontend fine calculation and payment tracking
- API-backed data with JWT auth

## Run

```bash
npm install
npm start
```

Set `VITE_API_BASE_URL` in `.env` if your backend is not running on `http://localhost:5000/api`.

## Project Structure

- `src/components` reusable layout and shared UI
- `src/context` global state and actions
- `src/data` seeded users, books, and requests
- `src/pages` route-level screens
- `src/utils` storage and helper utilities
