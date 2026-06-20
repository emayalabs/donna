import logging
from datetime import datetime, timezone

from fastapi import APIRouter, Request, Response
from pymongo.errors import DuplicateKeyError

from backend.database import get_database
from backend.models import WaitlistRequest, WaitlistResponse
from backend.rate_limit import client_ip, limiter, waitlist_rate_limit

logger = logging.getLogger("donna.waitlist")

router = APIRouter(tags=["waitlist"])


@router.post("/waitlist", response_model=WaitlistResponse)
@limiter.limit(waitlist_rate_limit)
async def join_waitlist(
    request: Request, response: Response, payload: WaitlistRequest
) -> WaitlistResponse:
    db = get_database()
    email = payload.email.strip().lower()

    document = {
        "email": email,
        "created_at": datetime.now(timezone.utc),
        "source": "landing",
        "ip": client_ip(request),
        "user_agent": request.headers.get("user-agent", "")[:512],
    }

    try:
        await db.waitlist.insert_one(document)
    except DuplicateKeyError:
        # Idempotent, and we deliberately avoid revealing whether the address
        # was already registered (no enumeration).
        return WaitlistResponse(
            status="ok", message="You're already on the list."
        )

    logger.info("New waitlist signup")
    return WaitlistResponse(
        status="ok",
        message="You're on the list. We'll be in touch when Donna is ready.",
    )
