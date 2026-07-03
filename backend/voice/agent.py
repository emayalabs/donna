from __future__ import annotations

import logging
from collections.abc import AsyncIterable

from livekit import rtc
from livekit.agents import Agent, AgentSession, AutoSubscribe, JobContext, ModelSettings
from livekit.plugins import openai, sarvam, silero

from backend.config import get_settings

logger = logging.getLogger("donna.voice.agent")

SYSTEM_PROMPT = (
    "You are Donna, a helpful voice assistant. "
    "Keep your responses concise and conversational — one or two sentences at most. "
    "Do not use markdown, bullet points, or any formatting in your replies."
)

_CHAT_TOPIC = "lk.chat"


class DonnaAgent(Agent):
    def __init__(self, room: rtc.Room) -> None:
        super().__init__(instructions=SYSTEM_PROMPT)
        self._room = room
        self._chat_mode = False

    async def tts_node(
        self, text: AsyncIterable[str], model_settings: ModelSettings
    ):
        if self._chat_mode:
            chunks: list[str] = []
            async for chunk in text:
                chunks.append(chunk)
            reply = "".join(chunks).strip()
            if reply:
                await self._room.local_participant.send_text(reply, topic=_CHAT_TOPIC)
            return  # yield nothing — no audio in chat mode

        async for frame in Agent.default.tts_node(self, text, model_settings):
            yield frame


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

    donna = DonnaAgent(room=ctx.room)

    session = AgentSession(
        vad=vad,
        stt=stt_plugin,
        llm=llm_plugin,
        tts=tts_plugin,
    )

    @session.on("error")
    def on_session_error(error: Exception) -> None:
        logger.error("Agent session error: %s", error, exc_info=error)

    @ctx.room.on("participant_attributes_changed")
    def on_attributes_changed(
        changed_attributes: dict[str, str], participant: rtc.Participant
    ) -> None:
        if "inputMode" not in changed_attributes:
            return
        mode = participant.attributes.get("inputMode", "voice")
        logger.info(
            "Input mode → '%s' (participant: %s)", mode, participant.identity
        )
        donna._chat_mode = mode == "chat"
        if donna._chat_mode:
            session.interrupt()

    logger.info("Starting agent session…")
    await session.start(donna, room=ctx.room)
    logger.info("Sending greeting…")
    await session.generate_reply(
        instructions="Greet the user warmly and offer your assistance."
    )
    logger.info("Agent ready in room: %s", ctx.room.name)
