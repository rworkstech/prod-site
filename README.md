# Personal Portfolio

A personal portfolio site to link from a resume.

- **Frontend:** React + TypeScript, Vite, Tailwind CSS v4, pnpm (`frontend/`)
- **Backend:** Python FastAPI (`backend/`). It serves `/api/*` and the built static site.

The site is fully static: `pnpm build` produces plain HTML/CSS/JS in `frontend/dist` that any static host can serve. FastAPI is there to host the build from one process and for any API you add later (e.g. a contact form).

## Project layout

```
frontend/
  public/            favicon, resume.pdf, headshot (served as-is)
  src/
    data/profile.ts  ← ALL site content lives here
    components/      page sections (Hero, Experience, Projects, ...)
    hooks/           theme toggle, active-section nav highlight
    index.css        Tailwind import + theme colors (change the accent here)
backend/
  app/main.py        FastAPI app: /api/health + serves frontend/dist
  tests/             pytest tests
```

## Prerequisites

- Node 20+ and pnpm
- Python 3.11+

## Development

Run the frontend and backend in two terminals.

```bash
# Terminal 1: frontend at http://localhost:5173
cd frontend
pnpm install
pnpm dev
```

```bash
# Terminal 2: API at http://127.0.0.1:8000 (docs at /api/docs)
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # macOS / Linux
pip install -r requirements-dev.txt
uvicorn app.main:app --reload
```

Vite proxies `/api/*` to the backend, so frontend code can call `fetch('/api/...')` directly.

## Production build

```bash
cd frontend && pnpm build                       # outputs frontend/dist
cd ../backend && uvicorn app.main:app --host 0.0.0.0 --port 8000
```

FastAPI now serves the site at `/` and the API at `/api`. Alternatively, deploy just `frontend/dist` to a static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages) and skip the backend.

Optional environment variables for the backend:

| Variable          | Purpose                                                            |
| ----------------- | ------------------------------------------------------------------ |
| `FRONTEND_DIST`   | Path to the built frontend (default `../frontend/dist`)            |
| `ALLOWED_ORIGINS` | Comma-separated origins for CORS, if the frontend is on another domain |

## Customizing

1. Edit `frontend/src/data/profile.ts`: name, tagline, experience, projects, skills, education, links.
2. Add your resume as `frontend/public/resume.pdf` (or change `resumeUrl`).
3. Optional: add a headshot to `frontend/public/` and set `photoUrl` (e.g. `/headshot.jpg`).
4. Update the `<title>` and meta description in `frontend/index.html`, and the initials in `frontend/public/favicon.svg`.
5. Change the accent color in `frontend/src/index.css` (`--accent`).

## Checks

```bash
cd frontend && pnpm lint && pnpm build
cd backend && pytest
```
