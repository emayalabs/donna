from __future__ import annotations

import logging

from livekit.agents import WorkerOptions, cli

from backend.config import get_settings
from backend.voice.agent import entrypoint

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s  %(name)-28s %(levelname)-8s %(message)s",
)
logger = logging.getLogger("donna.voice.worker")

if __name__ == "__main__":
    settings = get_settings()

    # Startup config dump — masks secrets so logs are safe to share.
    logger.info("=== Donna Voice Worker starting ===")
    logger.info("  LiveKit URL        : %s", settings.livekit_url)
    logger.info(
        "  LiveKit API key    : %s…",
        settings.livekit_api_key[:6] if settings.livekit_api_key else "NOT SET",
    )
    logger.info("  LLM base URL       : %s", settings.llm_api_url or "NOT SET ⚠")
    logger.info("  LLM model          : %s", settings.llm_model or "NOT SET ⚠")
    logger.info(
        "  LLM API key        : %s", "SET ✓" if settings.llm_api_key else "NOT SET ⚠"
    )
    logger.info(
        "  Sarvam API key     : %s", "SET ✓" if settings.sarvam_api_key else "NOT SET ⚠"
    )
    logger.info("  Sarvam language    : %s", settings.sarvam_language)
    logger.info("  Sarvam speaker     : %s", settings.sarvam_speaker)

    cli.run_app(
        WorkerOptions(
            entrypoint_fnc=entrypoint,
            ws_url=settings.livekit_url,
            api_key=settings.livekit_api_key,
            api_secret=settings.livekit_api_secret,
        )
    )
