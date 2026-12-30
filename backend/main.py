"""FastAPI contact API — SMTP notifications for Muteeb Labs portfolio."""

from __future__ import annotations

import logging
import os
import sys
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.admin import router as admin_router
from routers.agent import router as agent_router
from routers.booking import router as booking_router
from routers.contact import router as contact_router
from services.agent_store import init_agent_db
from services.booking_store import init_db
from services.contact_store import init_contacts_db
from services.super_user_store import init_super_users_db


def _bootstrap_config() -> None:
    here = Path(__file__).resolve().parent
    # override=True so repo .env wins over stale shell exports (e.g. old BOOKING_TIMEZONE).
    load_dotenv(here.parent / ".env", override=True)
    load_dotenv(here / ".env", override=True)


_bootstrap_config()

_logging_level = getattr(logging, os.getenv("LOG_LEVEL", "INFO").upper(), logging.INFO)
logging.basicConfig(
    level=_logging_level,
    format="%(asctime)s %(levelname)s [%(name)s] %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)],
)

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
    host = os.getenv("EMAIL_HOST") or os.getenv("SMTP_HOST")
    missing: list[str] = []
    if not host:
        missing.append("EMAIL_HOST")
    if not os.getenv("EMAIL_USER"):
        missing.append("EMAIL_USER")
    if not os.getenv("EMAIL_PASS"):
        missing.append("EMAIL_PASS")
    if missing:
        logger.warning("SMTP incomplete (missing %s) — mail will fail until .env is set.", missing)
    else:
        logger.info("SMTP configured for %s", host)
    init_db()
    init_contacts_db()
    init_super_users_db()
    init_agent_db()
    yield


app = FastAPI(
    title="Muteeb Portfolio Contact API",
    version="1.0.0",
    description="Receives contact submissions and sends branded HTML email.",
    lifespan=lifespan,
)

_origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins or ["http://localhost:5173"],
    allow_credentials=False,
    allow_methods=("GET", "POST", "PATCH", "OPTIONS"),
    allow_headers=("*"),
)

app.include_router(contact_router)
app.include_router(booking_router)
app.include_router(admin_router)
app.include_router(agent_router)


@app.get("/healthz")
def healthz() -> dict[str, str]:
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host=os.getenv("API_HOST", "127.0.0.1"),
        port=int(os.getenv("API_PORT", "8000")),
        reload=os.getenv("API_RELOAD", "true").lower() in ("1", "true", "yes", "on"),
        log_level=os.getenv("LOG_LEVEL", "info").lower(),
    )
