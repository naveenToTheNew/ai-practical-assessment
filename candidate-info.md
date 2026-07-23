# Candidate Information

- **Name:** Naveen
- **Role:** Senior Software Engineer
- **Primary Technology Stack:** JavaScript / TypeScript — React + Node.js
- **Primary AI Tool Used:** Cursor
- **Project Option Selected:** Support Ticket Management System (Backend-heavy, Core)
- **Assessment Start Date:** 2026-07-23
- **Submission Date:** 2026-07-23

## Project Summary

A small internal Support Ticket Management System. Users can create tickets, list and
view them, update fields and reassign, add comments, search by keyword, filter by
status, and progress tickets through an enforced status state machine. Data is
persisted in a database and survives restart.

## Tools Used

- **AI:** Cursor (spec-driven workflow with persistent project context and rules)
- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** SQLite
- **Testing:** integration tests for the status state machine

## Setup Summary

See `README.md` for full setup, migration, seed, and run instructions. In short:

```bash
# Backend (API + DB)
cd src/backend && npm install && npm run migrate && npm run seed && npm run dev
# Frontend
cd src/frontend && npm install && npm run dev   # http://localhost:5173
# Tests
cd src/backend && npm test                       # 31 passing
```

Repository: https://github.com/naveenToTheNew/ai-practical-assessment
