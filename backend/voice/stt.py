from __future__ import annotations

import io
import logging
import wave

import httpx
from livekit import rtc
from livekit.agents import stt
from livekit.agents.types import (
    DEFAULT_API_CONNECT_OPTIONS,
    NOT_GIVEN,
    APIConnectOptions,
    NotGivenOr,
)
from livekit.agents.utils import AudioBuffer

logger = logging.getLogger("donna.voice.stt")

SARVAM_STT_URL = "https://api.sarvam.ai/speech-to-text"


def _frames_to_wav(frames: list[rtc.AudioFrame]) -> bytes:
    if not frames:
        return b""
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wf:
        wf.setnchannels(frames[0].num_channels)
        wf.setsampwidth(2)  # 16-bit PCM
        wf.setframerate(frames[0].sample_rate)
        for frame in frames:
            wf.writeframes(bytes(frame.data))
    return buf.getvalue()


async def _call_sarvam_api(
    api_key: str,
    language: str,
    model: str,
    wav_bytes: bytes,
) -> str:
    """POST audio to Sarvam STT and return the transcript (empty string on failure)."""
    async with httpx.AsyncClient(timeout=30.0) as client:
        resp = await client.post(
            SARVAM_STT_URL,
            headers={"api-subscription-key": api_key},
            files={"file": ("audio.wav", wav_bytes, "audio/wav")},
            data={"model": model, "language_code": language},
        )
        resp.raise_for_status()
        return resp.json().get("transcript", "")


class SarvamSTT(stt.STT):
    """Sarvam Saarika speech-to-text plugin for LiveKit agents."""

    def __init__(
        self,
        *,
        api_key: str,
        language: str = "en-IN",
        model: str = "saarika:v2",
    ) -> None:
        super().__init__(
            capabilities=stt.STTCapabilities(streaming=True, interim_results=True)
        )
        self._api_key = api_key
        self._language = language
        self._model = model

    async def _recognize_impl(
        self,
        buffer: AudioBuffer,
        *,
        language: NotGivenOr[str] = NOT_GIVEN,
        conn_options: APIConnectOptions,
    ) -> stt.SpeechEvent:
        frames = buffer if isinstance(buffer, list) else [buffer]
        resolved_language = language if language is not NOT_GIVEN else self._language
        wav_bytes = _frames_to_wav(frames)
        try:
            transcript = await _call_sarvam_api(
                self._api_key, str(resolved_language), self._model, wav_bytes
            )
        except Exception:
            logger.exception("Sarvam STT request failed")
            transcript = ""
        return stt.SpeechEvent(
            type=stt.SpeechEventType.FINAL_TRANSCRIPT,
            alternatives=[
                stt.SpeechData(
                    text=transcript,
                    language=str(resolved_language),
                    confidence=1.0,
                )
            ],
        )

    def stream(
        self,
        *,
        language: NotGivenOr[str] = NOT_GIVEN,
        conn_options: APIConnectOptions = DEFAULT_API_CONNECT_OPTIONS,
    ) -> "_SarvamSpeechStream":
        resolved_language = language if language is not NOT_GIVEN else self._language
        return _SarvamSpeechStream(
            stt_instance=self,
            api_key=self._api_key,
            language=resolved_language,
            model=self._model,
            conn_options=conn_options,
        )


class _SarvamSpeechStream(stt.SpeechStream):
    def __init__(
        self,
        *,
        stt_instance: SarvamSTT,
        api_key: str,
        language: NotGivenOr[str],
        model: str,
        conn_options: APIConnectOptions,
    ) -> None:
        super().__init__(stt=stt_instance, conn_options=conn_options)
        self._api_key = api_key
        self._language = language
        self._model = model

    async def _run(self) -> None:
        frames: list[rtc.AudioFrame] = []

        async for event in self._input_ch:
            if isinstance(event, self._FlushSentinel):
                break
            frames.append(event)

        if not frames:
            return

        wav_bytes = _frames_to_wav(frames)

        try:
            transcript = await _call_sarvam_api(
                self._api_key, str(self._language or "en-IN"), self._model, wav_bytes
            )
        except Exception:
            logger.exception("Sarvam STT request failed")
            return

        if transcript:
            self._event_ch.send_nowait(
                stt.SpeechEvent(
                    type=stt.SpeechEventType.FINAL_TRANSCRIPT,
                    alternatives=[
                        stt.SpeechData(
                            text=transcript,
                            language=str(self._language or "en-IN"),
                            confidence=1.0,
                        )
                    ],
                )
            )
