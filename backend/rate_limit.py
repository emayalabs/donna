from slowapi import Limiter
from slowapi.util import get_remote_address
from starlette.requests import Request

from backend.config import get_settings


def client_ip(request: Request) -> str:
    """Resolve the real client IP, honoring a single proxy hop (Next.js rewrite)."""
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return get_remote_address(request)


def waitlist_rate_limit() -> str:
    return get_settings().waitlist_rate_limit


def voice_token_rate_limit() -> str:
    return get_settings().voice_token_rate_limit


limiter = Limiter(key_func=client_ip, headers_enabled=True)
