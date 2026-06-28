from __future__ import annotations

import asyncio
import base64
import io
import logging
import wave

import httpx
from livekit import rtc
from livekit.agents import tts, utils

logger = logging.getLogger("donna.voice.tts")

SARVAM_TTS_URL = "https://api.sarvam.ai/text-to-speech"
# Sarvam TTS returns 22050 Hz mono WAV by default
SARVAM_SAMPLE_RATE = 22050
SARVAM_NUM_CHANNELS = 1


def _wav_bytes_to_frame(wav_bytes: bytes) -> rtc.AudioFrame:
    buf = io.BytesIO(wav_bytes)
    with wave.open(buf, "rb") as wf:
        raw = wf.readframes(wf.getnframes())
        sample_rate = wf.getframerate()
        num_channels = wf.getnchannels()
        samples_per_channel = wf.getnframes()
    return rtc.AudioFrame(
        data=raw,
        sample_rate=sample_rate,
        num_channels=num_channels,
        samples_per_channel=samples_per_channel,
    )


class SarvamTTS(tts.TTS):
    """Sarvam Bulbul text-to-speech plugin for LiveKit agents."""

    def __init__(
        self,
        *,
        api_key: str,
        language: str = "hi-IN",
        speaker: str = "meera",
        model: str = "bulbul:v1",
    ) -> None:
        super().__init__(
            capabilities=tts.TTSCapabilities(streaming=False),
            sample_rate=SARVAM_SAMPLE_RATE,
            num_channels=SARVAM_NUM_CHANNELS,
        )
        self._api_key = api_key
        self._language = language
        self._speaker = speaker
        self._model = model

    def synthesize(self, text: str) -> "_SarvamChunkedStream":
        return _SarvamChunkedStream(
            self,
            input_text=text,
            api_key=self._api_key,
            language=self._language,
            speaker=self._speaker,
            model=self._model,
        )


class _SarvamChunkedStream(tts.ChunkedStream):
    def __init__(
        self,
        tts_instance: SarvamTTS,
        *,
        input_text: str,
        api_key: str,
        language: str,
        speaker: str,
        model: str,
    ) -> None:
        super().__init__(tts_instance, input_text)
        self._api_key = api_key
        self._language = language
        self._speaker = speaker
        self._model = model

    async def _run(self) -> None:
        async with httpx.AsyncClient(timeout=30.0) as client:
            try:
                resp = await client.post(
                    SARVAM_TTS_URL,
                    headers={
                        "api-subscription-key": self._api_key,
                        "Content-Type": "application/json",
                    },
                    json={
                        "inputs": [self._input_str],
                        "target_language_code": self._language,
                        "speaker": self._speaker,
                        "model": self._model,
                    },
                )
                resp.raise_for_status()
                audios: list[str] = resp.json().get("audios", [])
            except Exception:
                logger.exception("Sarvam TTS request failed")
                return

        for b64_audio in audios:
            wav_bytes = base64.b64decode(b64_audio)
            frame = _wav_bytes_to_frame(wav_bytes)
            self._event_ch.send_nowait(
                tts.SynthesizedAudio(
                    request_id=utils.shortuuid("sarvam-"),
                    segment_id=utils.shortuuid("seg-"),
                    frame=frame,
                )
            )
