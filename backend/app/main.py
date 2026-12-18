"""FastAPI backend for the portfolio site.

- Routes under /api are the backend API.
- Everything else serves the static React build from frontend/dist,
  so one process can host the whole site in production.
"""

import os
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).resolve().parents[2]
FRONTEND_DIST = Path(os.getenv("FRONTEND_DIST", BASE_DIR / "frontend" / "dist"))

# Comma-separated list, e.g. "https://yourname.dev,https://www.yourname.dev".
# Only needed if the frontend is hosted on a different domain than this API.
ALLOWED_ORIGINS = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "").split(",") if o.strip()]

app = FastAPI(
    title="Portfolio API",
    docs_url="/api/docs",
    redoc_url=None,
    openapi_url="/api/openapi.json",
)

if ALLOWED_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=ALLOWED_ORIGINS,
        allow_methods=["GET", "POST"],
        allow_headers=["*"],
    )


@app.get("/api/health")
def health() -> dict[str, str]:
    """Simple check that the server is up. Useful for hosting platforms."""
    return {"status": "ok"}


# Serve the built frontend last so /api routes take priority.
# html=True serves index.html for "/" and the site's static assets.
if FRONTEND_DIST.is_dir():
    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")
