import logging
from datetime import timedelta

from fastapi import APIRouter, HTTPException, Request, Response, status
from livekit.api import AccessToken, VideoGrants
from pydantic import BaseModel, Field

from backend.config import get_settings
from backend.rate_limit import limiter, voice_token_rate_limit

logger = logging.getLogger("donna.voice")

router = APIRouter(prefix="/voice", tags=["voice"])

# Charset + length bounds: prevents oversized JWTs and confusing identities.
_NAME_PATTERN = r"^[A-Za-z0-9_-]{1,64}$"


class TokenRequest(BaseModel):
    room: str = Field(pattern=_NAME_PATTERN)
    identity: str = Field(pattern=_NAME_PATTERN)


class TokenResponse(BaseModel):
    token: str
    livekit_url: str


@router.post("/token", response_model=TokenResponse)
@limiter.limit(voice_token_rate_limit)
async def get_voice_token(
    request: Request, response: Response, payload: TokenRequest
) -> TokenResponse:
    """Issue a short-lived LiveKit JWT so a client can join a voice room."""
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
        .with_grants(
            VideoGrants(
                room_join=True,
                room=payload.room,
                can_publish=True,
                can_subscribe=True,
                can_publish_data=True,
                can_update_own_metadata=True,
            )
        )
        .with_ttl(timedelta(minutes=15))
        .to_jwt()
    )

    return TokenResponse(token=token, livekit_url=settings.livekit_url)
