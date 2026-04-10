# BU Compass Global

BU Compass Global is a high-fidelity frontend prototype for an AI-powered first semester companion designed for new international students. The experience centers on action-first guidance: what matters today, what is at risk soon, and what the student should do next without feeling overwhelmed.

## What is included

- Personalized dashboard with a prominent "Today's Plan"
- First-semester onboarding tracker and readiness pulse
- AI companion panel with structured, non-chatbot responses
- Dynamic journey checklist across pre-arrival, first week, first month, and ongoing stages
- Belonging recommendations with tailored reasons
- Guided life setup flows for banking, transportation, and health insurance
- Calm smart alerts for deadlines and events
- Responsive layout, motion, hover states, and polished visual treatment

## Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Local setup

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

The app runs on `http://localhost:5173`.

### Production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

The preview server runs on `http://localhost:4173`.

## Project structure

```text
bu-compass-global/
├── public/
├── src/
│   ├── components/        # UI sections and reusable surfaces
│   ├── data/              # personalized mock data and types
│   ├── App.tsx            # page composition
│   ├── index.css          # Tailwind entry + global styling
│   └── main.tsx
├── render.yaml            # Render static site blueprint
├── postcss.config.js
└── package.json
```

## Render deployment

This project is configured as a Render static site.

### Option 1: Deploy with the included `render.yaml`

Render can auto-detect the blueprint and use:

- Build command: `npm install && npm run build`
- Publish directory: `dist`
- SPA rewrite: `/* -> /index.html`

### Option 2: Manual Render setup

Create a new `Static Site` in Render with:

- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

Add a rewrite rule so all routes point to `/index.html`.

## Notes for extension

- All data is currently mocked in `src/data/mock-data.ts`.
- The component structure is ready to connect to an API later.
- The UI is designed as a product prototype, not a static information portal, so interaction patterns are already separated into focused sections.
