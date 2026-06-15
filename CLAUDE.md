# HRMS Project — Claude Code Master Prompt

## ROLE & CONTEXT
Act as a senior full-stack architect. This is a production-grade HR Management System for a real company (not a prototype). Build the foundation now so future modules (Attendance, Payroll, Leave, Recruitment, etc.) can be added without rewrites.

**Stack:** React (frontend) · Node.js/Express (backend, REST API) · MySQL · Local file storage (structured for future S3/Azure migration) · Feature-based modular architecture.

## ENGINEERING STANDARDS (apply to all code, always)
- Feature-based folders, separation of concerns, reusable services/components/API & DB layers
- Security: input validation (client + server), parameterized queries, XSS-safe rendering, file-upload type/size checks, env vars for secrets, centralized config
- Reliability: structured error handling, logging, DB transactions where needed
- DB tables: include `id`, `created_at`, `updated_at`, `deleted_at` (soft delete) + proper FKs/indexes
- Auth-ready (not implemented yet): create `users`, `roles`, `permissions`, `role_permissions`, `user_roles` tables now; add `// AUTH_MIDDLEWARE_HERE` comments at protected route entry points; onboarding records must include FK-ready fields to link to `users` later

## CURRENT SCOPE — BUILD ONLY THIS
1. **App shell**: Dashboard with sidebar (Logo, Onboarding, Employee Directory) + topbar (search, notifications, profile). Other modules = disabled placeholder cards. Responsive (desktop/tablet/mobile).
2. **Onboarding module**: Employee list (search, pagination, sort, count, "+ New Employee" → opens wizard)
3. **Employee Profile page**: Personal Info, Professional Info, Documents (preview/download), Roles & Permissions — each section editable
4. **5-Step Onboarding Wizard** (stepper: side on desktop, top on mobile; supports save-draft/resume/edit-previous-step):
   - Step 1 – Personal: name, email, phone, DOB, gender, address, photo upload
   - Step 2 – Professional: employee ID (auto-gen), department, designation, reporting manager, joining date, employment type
   - Step 3 – Documents: photo, ID proof, certificates, resume, offer letter (type/size validation + preview)
   - Step 4 – Role assignment: Employee / Manager / HR / Admin (granular permissions added later)
   - Step 5 – Review & submit (edit links back to each step)

## DATABASE SCHEMA (design + create now)
Tables: `employees`, `employee_personal_info`, `employee_professional_info`, `employee_documents`, `onboarding_status`, plus auth-prep tables `users`, `roles`, `permissions`, `user_roles`, `role_permissions`.
For each table: define columns, types, keys, relationships, and briefly justify its purpose.

## WORKFLOW
Work incrementally, one piece at a time:
1. Propose folder structure + DB schema → wait for my confirmation
2. Scaffold backend (DB schema + models + onboarding API routes)
3. Scaffold frontend (dashboard shell + onboarding list/profile/wizard)
4. After each step, briefly note scalability/future-integration points (1-2 lines max, no long essays)

Keep explanations brief — prioritize working code over narration. Don't implement login/auth screens yet. No mock data that would break in production.

**Start with step 1: propose the folder structure and full DB schema for confirmation.**
