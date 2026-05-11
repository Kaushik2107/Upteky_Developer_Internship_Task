# Candidate Management Dashboard

Responsive Candidate Management Dashboard built for the Upteky Developer Internship task.

## Features

- Applicant listing with name, email, college, skills, status, and applied date
- Search across applicants plus status and skill filters
- Applicant detail panel with contact info, score, skills, links, and source
- Add applicant form with validation and inline error handling
- Public API integration using DummyJSON users, with a local fallback dataset
- Dark mode, pagination, mock authentication, local persistence, and mobile-first layouts
- React reducer-based state management with TypeScript models

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- DummyJSON public API

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The demo login form accepts the prefilled recruiter credentials.

## Build

```bash
npm run build
npm run preview
```

## Deployment

The project is ready for Vercel or Netlify.

- Build command: `npm run build`
- Output directory: `dist`

## Notes

- Manually added applicants are stored in `localStorage`.
- If the public API is unavailable, the app displays the fallback candidate dataset and shows a warning.
- Generated files, local logs, environment files, dependencies, build output, and the assignment PDF are excluded from GitHub via `.gitignore`.
