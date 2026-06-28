from __future__ import annotations

import logging

from fastapi import APIRouter, HTTPException, status
from livekit.api import AccessToken, VideoGrants
from pydantic import BaseModel

from backend.config import get_settings

logger = logging.getLogger("donna.voice")

router = APIRouter(prefix="/voice", tags=["voice"])


class TokenRequest(BaseModel):
    room: str
    identity: str


class TokenResponse(BaseModel):
    token: str
    livekit_url: str


@router.post("/token", response_model=TokenResponse)
async def get_voice_token(payload: TokenRequest) -> TokenResponse:
    """Issue a LiveKit JWT so a client can join a voice room."""
    settings = get_settings()

    if not settings.livekit_api_key or not settings.livekit_api_secret:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Voice service is not configured.",
        )

    token = (
        AccessToken(
            api_key=settings.livekit_api_key,
            api_secret=settings.livekit_api_secret,
        )
        .with_identity(payload.identity)
        .with_name(payload.identity)
        .with_grants(VideoGrants(room_join=True, room=payload.room))
        .to_jwt()
    )

    return TokenResponse(token=token, livekit_url=settings.livekit_url)
