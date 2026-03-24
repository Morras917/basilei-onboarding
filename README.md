# Basilei — Client Onboarding

A luxury-styled client onboarding form for Basilei, built with Next.js and SQLite.

## Features

- **Beautiful form** matching the original Basilei design (bilingual Afrikaans/English)
- **Backend persistence** — submissions saved to SQLite via `better-sqlite3`
- **Admin view** at `/submissions` to see all submitted onboarding forms
- **API** at `/api/submissions` (GET to list, POST to create)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the onboarding form.

Visit [http://localhost:3000/submissions](http://localhost:3000/submissions) to view all submissions.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- SQLite via better-sqlite3
- Custom CSS (no Tailwind — preserves the original luxury aesthetic)
