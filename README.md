# SMAART-HR · HRMS Onboarding Module

A production-grade **HR Management System** built with React, Node.js/Express, and MySQL.  
This repository covers the **Onboarding module** — the foundation on which future modules (Attendance, Leave, Payroll, Recruitment) will be built.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
  - [1. Clone the repository](#1-clone-the-repository)
  - [2. MySQL setup (Windows)](#2-mysql-setup-windows)
  - [3. Backend setup](#3-backend-setup)
  - [4. Frontend setup](#4-frontend-setup)
- [Running the App](#running-the-app)
- [API Reference](#api-reference)
- [Environment Variables](#environment-variables)
- [Folder Structure](#folder-structure)
- [Future Modules](#future-modules)
---

## Overview

SMAART-HR is a modular HRMS built for real company use — not a prototype. The architecture is designed so future modules (Attendance, Payroll, Leave, Recruitment) can be added without rewrites.

**Current scope (built):**
- Dashboard with sidebar and topbar
- 5-step Employee Onboarding Wizard (with save-draft, resume, and edit-previous-step)
- Employee Profile page (scrollable, all sections editable)
- Document upload with preview/download
- Role assignment (Employee / Manager / HR / Admin)
- Auth-ready schema (users, roles, permissions tables created; `AUTH_MIDDLEWARE_HERE` comments at every protected route)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Vite, Axios |
| Backend | Node.js, Express 4, REST API |
| Database | MySQL 8.0 |
| File Storage | Local (structured for future S3/Azure migration) |
| Icons | Lucide React |
| Styling | Plain CSS with design tokens (no UI library dependency) |

---

## Project Structure

```
hrms/
├── backend/                    # Node.js / Express REST API
│   ├── src/
│   │   ├── config/             # env config, upload config
│   │   ├── db/
│   │   │   ├── migrations/     # 11 numbered SQL files (run in order)
│   │   │   ├── pool.js         # MySQL connection pool
│   │   │   └── migrate.js      # Migration runner (npm run migrate)
│   │   ├── middlewares/        # Error handler, validation, file upload
│   │   ├── modules/
│   │   │   ├── onboarding/     # Wizard API (5 steps)
│   │   │   ├── employees/      # Employee list + profile sections
│   │   │   ├── documents/      # Upload, preview, download, delete
│   │   │   ├── departments/    # Dropdown data
│   │   │   └── roles/          # Dropdown data
│   │   ├── storage/            # Local provider (swap for S3 here)
│   │   └── utils/              # apiResponse, pagination, logger, employeeCode
│   ├── uploads/                # Uploaded files (gitignored)
│   └── .env.example
│
└── frontend/                   # React + Vite SPA
    └── src/
        ├── app/
        │   ├── layout/         # Sidebar, Topbar, DashboardLayout
        │   └── routes.jsx      # All routes defined here
        ├── components/ui/      # Shared: Field, Badge, Stepper, Pagination, FileDropzone, Toast
        ├── features/
        │   ├── dashboard/      # Dashboard with stat cards + placeholder modules
        │   ├── onboarding/     # Employee list, 5-step wizard, hook, API
        │   └── employee-profile/ # Profile page, 4 editable sections, API
        └── services/
            └── apiClient.js    # Axios instance (auth interceptor slot built in)
```

---

## Database Schema

11 tables, created in order by migrations:

| # | Table | Purpose |
|---|---|---|
| 001 | `roles` | Employee / Manager / HR / Admin — seeded automatically |
| 002 | `permissions` | Granular permission names (populated when auth ships) |
| 003 | `role_permissions` | Many-to-many: roles ↔ permissions |
| 004 | `departments` | Normalized department list for dropdown |
| 005 | `employees` | Core identity record; holds `employee_code`, `status`, `intended_role_id` |
| 006 | `employee_documents` | All uploaded files — type, path, mime, size |
| 007 | `employee_personal_info` | DOB, gender, address, photo FK |
| 008 | `employee_professional_info` | Department, designation, manager, joining date |
| 009 | `onboarding_status` | Wizard step-completion tracking for save-draft/resume |
| 010 | `users` | Auth accounts (linked to employees via FK — schema ready, logic pending) |
| 011 | `user_roles` | Many-to-many: users ↔ roles |

All tables include `id`, `created_at`, `updated_at`, `deleted_at` (soft delete) and proper foreign keys.

Employee codes are auto-generated as **`EMP-YYYY-NNNN`** (e.g. `EMP-2026-0001`).

---

## Features

### Dashboard
- Total employee count and in-progress onboarding drafts at a glance
- Placeholder cards for upcoming modules (Attendance, Leave, Payroll, Recruitment)

### Onboarding Wizard (5 steps)
| Step | Content |
|---|---|
| 1 — Personal | Name, email, phone, DOB, gender, full address |
| 2 — Professional | Auto-generated employee ID, department, designation, reporting manager, joining date, employment type |
| 3 — Documents | Photo, ID proof, resume, offer letter, certificates — type/size validated, each uploadable individually |
| 4 — Role assignment | Employee / Manager / HR / Admin selection |
| 5 — Review & Submit | Read-only summary of all steps with "Edit" links back to each; submits and activates the employee |

- **Save draft**: every "Save & continue" persists to the backend immediately
- **Resume**: closing and reopening picks up exactly where you left off
- **Edit previous step**: jump back to any completed step without losing data

### Employee Profile Page
- Single scrollable page showing all four sections stacked:
  - Personal Information
  - Professional Information
  - Documents (upload/preview/delete)
  - Roles & Permissions
- Every section has an independent **Edit** button with inline save

### Document Management
- Drag-and-drop or click-to-upload
- Validates file type and size on both client and server
- Preview (inline for images/PDFs) and delete
- Uploaded employee photo is displayed in the profile header avatar

---

## Prerequisites

- **Node.js** 18 or higher — https://nodejs.org
- **npm** 9 or higher (comes with Node)
- **MySQL** 8.0 — see setup steps below
- **Git** — https://git-scm.com

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/hrms-onboarding.git
cd hrms-onboarding
```

Or if you received the project as a zip — extract it so you have an `hrms/` folder containing `backend/` and `frontend/`.

---

### 2. MySQL Setup (Windows)

**Step 1 — Download**  
Go to https://dev.mysql.com/downloads/installer/ and download the **MySQL Installer for Windows** (the larger "community" `.msi`, not the web-only version).

**Step 2 — Install**  
Run the installer → choose **Server only** → click Execute to install.

**Step 3 — Configure**  
The configuration wizard will launch automatically:
- Port: `3306` (leave as default)
- Authentication: `Use Strong Password Encryption` (default)
- **Set a root password** — write this down, you'll need it

**Step 4 — Verify**  
Open Command Prompt and run:
```cmd
mysql -u root -p
```
Enter your password. If you see `mysql>` it's running. Type `exit` to leave.

> If `mysql` is not recognized, add `C:\Program Files\MySQL\MySQL Server 8.0\bin` to your system PATH (Environment Variables → System Variables → Path) and open a new terminal.

---

### 3. Backend Setup

```bash
cd hrms/backend

# Copy the example env file
copy .env.example .env      # Windows
# cp .env.example .env      # macOS/Linux
```

Open `.env` and fill in your MySQL credentials:

```env
PORT=4000
NODE_ENV=development

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=hrms

UPLOAD_DIR=./uploads
MAX_FILE_SIZE_MB=10
ALLOWED_DOC_MIME=image/jpeg,image/png,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document

CORS_ORIGIN=http://localhost:5173
```

Install dependencies and run migrations:

```bash
npm install
npm run migrate
```

Expected output:
```
apply 001_create_roles.sql
apply 002_create_permissions.sql
apply 003_create_role_permissions.sql
apply 004_create_departments.sql
apply 005_create_employees.sql
apply 006_create_employee_documents.sql
apply 007_create_employee_personal_info.sql
apply 008_create_employee_professional_info.sql
apply 009_create_onboarding_status.sql
apply 010_create_users.sql
apply 011_create_user_roles.sql
Migrations complete.
```

The `hrms` database and all tables are created automatically. The four roles (Employee, Manager, HR, Admin) are seeded.

---

### 4. Frontend Setup

Open a **second terminal** (keep the backend terminal open):

```bash
cd hrms/frontend

# Copy the example env file
copy .env.example .env      # Windows
# cp .env.example .env      # macOS/Linux
```

`.env` content (default is fine, no changes needed):
```env
VITE_API_BASE_URL=/api
```

Install dependencies:
```bash
npm install
```

---

## Running the App

You need **two terminals running at the same time**:

**Terminal 1 — Backend:**
```bash
cd hrms/backend
npm run dev
# HRMS API listening on port 4000 [development]
```

**Terminal 2 — Frontend:**
```bash
cd hrms/frontend
npm run dev
# Local: http://localhost:5173
```

Open **http://localhost:5173** in your browser.

> The Vite dev server automatically proxies all `/api` and `/uploads` requests to `localhost:4000` — no CORS issues during development.

### Quick health check
```bash
curl http://localhost:4000/api/health
# {"success":true,"status":"ok"}
```

---

## API Reference

All responses follow the envelope: `{ success: true, data: ..., meta: ... }`

### Onboarding (Wizard)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/onboarding` | Step 1 — create draft + personal info |
| GET | `/api/onboarding` | List all in-progress drafts |
| GET | `/api/onboarding/:employeeId` | Get full draft (for resume / edit) |
| PUT | `/api/onboarding/:employeeId/step1` | Update personal info |
| PUT | `/api/onboarding/:employeeId/step2` | Update professional info |
| PUT | `/api/onboarding/:employeeId/step4` | Assign role |
| POST | `/api/onboarding/:employeeId/submit` | Step 5 — submit and activate |

### Employees
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | List with search, sort, pagination |
| GET | `/api/employees/:id` | Full profile (all sections + documents) |
| PUT | `/api/employees/:id/personal-info` | Edit personal section |
| PUT | `/api/employees/:id/professional-info` | Edit professional section |
| PUT | `/api/employees/:id/role` | Edit role assignment |

### Documents
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/employees/:employeeId/documents` | Upload a file (multipart/form-data) |
| GET | `/api/employees/:employeeId/documents` | List all documents |
| GET | `/api/documents/:id/file` | Stream file for preview/download |
| DELETE | `/api/documents/:id` | Soft-delete a document |

### Reference Data
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/departments` | All departments (for dropdowns) |
| GET | `/api/roles` | All roles (for dropdowns) |
| GET | `/api/health` | Server health check |

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Default | Description |
|---|---|---|
| `PORT` | `4000` | API server port |
| `NODE_ENV` | `development` | Environment (`development` / `production`) |
| `DB_HOST` | `127.0.0.1` | MySQL host |
| `DB_PORT` | `3306` | MySQL port |
| `DB_USER` | `root` | MySQL username |
| `DB_PASSWORD` | — | MySQL password **(required)** |
| `DB_NAME` | `hrms` | Database name (created automatically) |
| `UPLOAD_DIR` | `./uploads` | Local file storage root |
| `MAX_FILE_SIZE_MB` | `10` | Max upload size in MB |
| `ALLOWED_DOC_MIME` | `image/jpeg,image/png,application/pdf,...` | Comma-separated allowed MIME types |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed frontend origin |

### Frontend (`frontend/.env`)

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `/api` | Backend API base path (proxied by Vite in dev) |

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `ER_ACCESS_DENIED_ERROR` on migrate | Check `DB_USER` / `DB_PASSWORD` in `backend/.env` |
| `ECONNREFUSED 127.0.0.1:3306` | MySQL service isn't running — open `services.msc` and start **MySQL80** |
| `mysql` command not found | Add MySQL bin folder to PATH (see MySQL setup Step 4 above) |
| Frontend shows no data / network errors | Confirm backend is running on port 4000 |
| File upload returns 400 | Check the file MIME type against `ALLOWED_DOC_MIME` in `.env` |
| Port conflict | Change `PORT` in `backend/.env` and update the proxy target in `frontend/vite.config.js` |

---

## Future Modules

The database schema and backend module structure are already designed to accommodate these without rewrites:

- **Attendance** — clock-ins, shifts, timesheets
- **Leave** — leave requests and approval workflow
- **Payroll** — salary runs, payslip generation
- **Recruitment** — job openings, candidate pipeline
- **Auth** — login/logout, JWT, role-based access control (`AUTH_MIDDLEWARE_HERE` comments mark every protected route)

---

## Built With

- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Express](https://expressjs.com)
- [MySQL2](https://github.com/sidorares/node-mysql2)
- [Lucide React](https://lucide.dev)
- [React Router](https://reactrouter.com)
- [Axios](https://axios-http.com)

