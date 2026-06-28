from __future__ import annotations

import logging

from livekit.agents import Agent, AgentSession, AutoSubscribe, JobContext
from livekit.plugins import openai, silero

from backend.config import get_settings
from backend.voice.stt import SarvamSTT
from backend.voice.tts import SarvamTTS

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

    await ctx.connect(auto_subscribe=AutoSubscribe.AUDIO_ONLY)

    session = AgentSession(
        vad=silero.VAD.load(),
        stt=SarvamSTT(
            api_key=settings.sarvam_api_key,
            language=settings.sarvam_language,
        ),
        llm=openai.LLM(
            model=settings.llm_model,
            base_url=settings.llm_api_url,
            api_key=settings.llm_api_key,
        ),
        tts=SarvamTTS(
            api_key=settings.sarvam_api_key,
            language=settings.sarvam_language,
            speaker=settings.sarvam_speaker,
        ),
    )

    await session.start(DonnaAgent(), room=ctx.room)
    await session.generate_reply(
        instructions="Greet the user warmly and offer your assistance."
    )
    logger.info("Agent started in room: %s", ctx.room.name)
