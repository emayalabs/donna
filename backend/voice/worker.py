"""
LiveKit worker entrypoint.

Run with:
    python -m backend.voice.worker dev       # local with auto-reload
    python -m backend.voice.worker start     # production
"""
from __future__ import annotations

from livekit.agents import WorkerOptions, cli

from backend.config import get_settings
from backend.voice.agent import entrypoint

if __name__ == "__main__":
    settings = get_settings()
    cli.run_app(
        WorkerOptions(
            entrypoint_fnc=entrypoint,
            ws_url=settings.livekit_url,
            api_key=settings.livekit_api_key,
            api_secret=settings.livekit_api_secret,
        )
    )
