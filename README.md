# NHIoT Vendor Management System

A Next.js MVP scaffold for an internal IoT vendor project management system based on the PRD. The app includes a public landing page, admin dashboard, project register, Kanban task board, finance summary, inventory tracking, documentation placeholders, and a PostgreSQL/Prisma schema.

## Stack

- Next.js App Router
- TypeScript
- TailwindCSS
- Prisma + PostgreSQL
- Auth.js-ready dependency setup
- Vercel deployment target

## Getting Started

```bash
npm install
npm run dev
```

Create `.env` with `DATABASE_URL` before running Prisma migrations.

```bash
npx prisma migrate dev
```

## MVP Coverage

- Landing page with services, portfolio, workflow, and contact CTA
- Admin login UI
- Dashboard analytics for projects, tasks, deadlines, and finance
- Project management overview with requirements and revision history
- Kanban-style task management
- Finance, inventory, and documentation modules
- Prisma data model for production persistence
