# Student Management System

A production-style **Admin-only Student Management Portal** built with the MERN stack (MongoDB, Express, React, Node.js). An administrator logs in securely and manages student records through a professional dashboard with search, filtering, pagination, and profile image uploads.

## Features

- Secure admin authentication with JWT and bcrypt password hashing
- Protected routes on both frontend and backend
- Dashboard with live statistics (total / active / inactive / recent students)
- Full student CRUD (create, read, update, delete)
- Profile image upload with type and size validation (JPG/PNG, max 2MB)
- Server-side search (by name/email), course filter, status filter — combinable
- Server-side pagination
- Toast notifications, loading states, empty states, and delete confirmation modal
- Fully responsive UI (desktop, laptop, tablet, mobile) with a collapsible sidebar
- Centralized error handling with consistent JSON API responses

## Tech Stack

**Frontend:** React, Vite, React Router DOM, Axios, Tailwind CSS, React Hook Form, Sonner (toasts), Lucide React (icons)

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Multer, CORS, dotenv

## Folder Structure

```
student-management-system/
├── client/                  # React frontend
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── pages/           # Route-level pages
│       ├── layouts/         # Shared page layout (sidebar + navbar)
│       ├── context/         # AuthContext (React Context API)
│       ├── services/        # Axios instance + API service modules
│       ├── hooks/           # Custom hooks (e.g. useDebounce)
│       └── utils/           # Formatting / helper utilities
└── server/                  # Express backend
    ├── config/              # MongoDB connection
    ├── controllers/         # Route handler logic
    ├── middleware/          # Auth, upload, and error middleware
    ├── models/               # Mongoose schemas (Admin, Student)
    ├── routes/               # Express routers
    ├── scripts/               # Admin/student seed scripts
    ├── uploads/students/     # Uploaded profile images
    └── utils/                # Shared backend helpers
```

## Installation

```bash
git clone <your-repo-url>
cd student-management-system
```

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

## Environment Variables

**server/.env**

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_management
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

**client/.env**

```env
VITE_API_URL=http://localhost:5000/api
```

Copy `.env.example` to `.env` in both folders and update values as needed.

## MongoDB Setup

Run MongoDB locally (default: `mongodb://127.0.0.1:27017`), or point `MONGO_URI` at a MongoDB Atlas connection string.

## Seed the First Admin

```bash
cd server
npm run seed:admin
```

Creates a default admin (development only — change this before deploying):

```
Email:    admin@example.com
Password: Admin@123
```

Optionally seed a few sample students:

```bash
npm run seed:students
```

## Start the Backend

```bash
cd server
npm run dev
```

Runs on `http://localhost:5000`.

## Start the Frontend

```bash
cd client
npm run dev
```

Runs on `http://localhost:5173`.

## Admin Login

Use the seeded credentials above at `/login`.

## API Documentation

### Auth

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Log in and receive a JWT |
| GET | `/api/auth/me` | Private | Get the current admin |

### Dashboard

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/dashboard/stats` | Private | Total / active / inactive / recent students |

### Students

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/students?page=&limit=&search=&course=&status=` | Private | List students (search, filter, paginate) |
| GET | `/api/students/:id` | Private | Get a single student |
| POST | `/api/students` | Private | Create a student (`multipart/form-data`) |
| PUT | `/api/students/:id` | Private | Update a student (`multipart/form-data`) |
| DELETE | `/api/students/:id` | Private | Delete a student |

All private routes require:

```
Authorization: Bearer <token>
```

## Notes

- Never commit `.env` files — use the provided `.env.example` files as a template.
- Change the default admin password before deploying to production.
"# student-managment-system" 
