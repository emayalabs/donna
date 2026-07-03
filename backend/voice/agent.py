from __future__ import annotations

import logging

from livekit.agents import Agent, AgentSession, AutoSubscribe, JobContext
from livekit.plugins import openai, sarvam, silero

from backend.config import get_settings

logger = logging.getLogger("donna.voice.agent")

SYSTEM_PROMPT = (
    "You are Donna, a helpful voice assistant. "
    "Keep your responses concise and conversational — one or two sentences at most. "
    "Do not use markdown, bullet points, or any formatting in your replies."
)


class DonnaAgent(Agent):
    def __init__(self) -> None:
        super().__init__(instructions=SYSTEM_PROMPT)


async def entrypoint(ctx: JobContext) -> None:
    settings = get_settings()
    logger.info("Job received — room: %s", ctx.room.name)

    await ctx.connect(auto_subscribe=AutoSubscribe.AUDIO_ONLY)
    logger.info("Connected to LiveKit room: %s", ctx.room.name)

    logger.info("Loading VAD (Silero)…")
    vad = silero.VAD.load()
    logger.info("VAD loaded ✓")

    logger.info(
        "Init STT — Sarvam Saarika, language=%s  model=%s",
        settings.sarvam_language,
        settings.sarvam_stt_model,
    )
    stt_plugin = sarvam.STT(
        api_key=settings.sarvam_api_key,
        language=settings.sarvam_language,
        model=settings.sarvam_stt_model,
    )

    logger.info(
        "Init LLM — base_url=%s  model=%s  api_key=%s",
        settings.llm_api_url or "NOT SET ⚠",
        settings.llm_model or "NOT SET ⚠",
        "SET ✓" if settings.llm_api_key else "NOT SET ⚠",
    )
    llm_plugin = openai.LLM(
        model=settings.llm_model,
        base_url=settings.llm_api_url,
        api_key=settings.llm_api_key,
    )

    logger.info(
        "Init TTS — Sarvam Bulbul, language=%s  speaker=%s  model=%s",
        settings.sarvam_language,
        settings.sarvam_speaker,
        settings.sarvam_tts_model,
    )
    tts_plugin = sarvam.TTS(
        api_key=settings.sarvam_api_key,
        target_language_code=settings.sarvam_language,
        speaker=settings.sarvam_speaker,
        model=settings.sarvam_tts_model,
    )

    session = AgentSession(
        vad=vad,
        stt=stt_plugin,
        llm=llm_plugin,
        tts=tts_plugin,
    )

    @session.on("error")
    def on_session_error(error: Exception) -> None:
        logger.error("Agent session error: %s", error, exc_info=error)

    logger.info("Starting agent session…")
    await session.start(DonnaAgent(), room=ctx.room)
    logger.info("Sending greeting…")
    await session.generate_reply(
        instructions="Greet the user warmly and offer your assistance."
    )
    logger.info("Agent ready in room: %s", ctx.room.name)
