"""Website chat assistant. Answers stream back as one JSON object per line."""

from __future__ import annotations

import asyncio
import json
from collections.abc import AsyncIterator
from typing import Any, Literal

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, ConfigDict, Field

from services import agent_service

router = APIRouter(prefix="/agent", tags=["agent"])

_running: set[asyncio.Task[None]] = set()


class ChatMessage(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    chat_id: str | None = Field(default=None, max_length=64)
    message: str = Field(..., min_length=1, max_length=1000)
    page: str | None = Field(default=None, max_length=100)
    # What the visitor finished in a card since their last message.
    done: list[Literal["booked", "sent"]] = Field(default_factory=list, max_length=2)


def _visitor(request: Request) -> str:
    """The visitor's address. Caddy sets it and nginx then adds Caddy's own, so it is second from the end."""
    hops = [hop.strip() for hop in request.headers.get("x-forwarded-for", "").split(",") if hop.strip()]
    if len(hops) >= 2:
        return hops[-2]
    return hops[0] if hops else (request.client.host if request.client else "unknown")


@router.get("/status")
def agent_status() -> dict[str, bool]:
    return {"available": agent_service.available()}


@router.post("/chat")
async def agent_chat(payload: ChatMessage, request: Request) -> StreamingResponse:
    try:
        chat = agent_service.open_chat(payload.chat_id, _visitor(request))
    except agent_service.AgentError as exc:
        raise HTTPException(status_code=exc.status, detail=str(exc)) from None

    events: asyncio.Queue[dict[str, Any] | None] = asyncio.Queue()

    async def run() -> None:
        try:
            await agent_service.reply(chat, payload.message, payload.page, payload.done, events.put)
        finally:
            await events.put(None)

    # A task of its own, so its cost is still counted when the visitor closes the page mid-answer.
    task = asyncio.create_task(run())
    _running.add(task)
    task.add_done_callback(_running.discard)

    async def lines() -> AsyncIterator[str]:
        yield json.dumps({"type": "chat", "id": chat.id}) + "\n"
        while (event := await events.get()) is not None:
            yield json.dumps(event, ensure_ascii=False) + "\n"

    return StreamingResponse(
        lines(),
        media_type="application/x-ndjson",
        headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"},
    )
