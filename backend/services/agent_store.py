"""What the chat assistant has cost so far, by day. Survives restarts so the limits hold."""

from __future__ import annotations

import os
from contextlib import closing
from datetime import datetime, timezone

from services.app_db import connect


def init_agent_db() -> None:
    with closing(connect()) as conn, conn:
        conn.execute("CREATE TABLE IF NOT EXISTS agent_usage (day TEXT PRIMARY KEY, cost_usd REAL NOT NULL)")


def _today() -> str:
    return datetime.now(timezone.utc).date().isoformat()


def add_cost(usd: float) -> None:
    with closing(connect()) as conn, conn:
        conn.execute(
            "INSERT INTO agent_usage (day, cost_usd) VALUES (?, ?) "
            "ON CONFLICT(day) DO UPDATE SET cost_usd = cost_usd + excluded.cost_usd",
            (_today(), usd),
        )


def _limit(name: str, default: float) -> float:
    try:
        return float(os.getenv(name, "") or default)
    except ValueError:
        return default


def within_budget() -> bool:
    day = _today()
    with closing(connect()) as conn:
        today, month = conn.execute(
            "SELECT COALESCE(SUM(CASE WHEN day = ? THEN cost_usd END), 0), COALESCE(SUM(cost_usd), 0) "
            "FROM agent_usage WHERE day LIKE ?",
            (day, f"{day[:7]}-%"),
        ).fetchone()
    return today < _limit("AGENT_DAILY_LIMIT_USD", 2) and month < _limit("AGENT_MONTHLY_LIMIT_USD", 10)
