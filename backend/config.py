from __future__ import annotations

from functools import lru_cache
from typing import Optional
from urllib.parse import quote_plus

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application configuration, loaded from environment variables / .env."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    environment: str = "production"

    # MongoDB (application user — least privilege)
    mongo_host: str = "mongo"
    mongo_port: int = 27017
    mongo_db_name: str = "donna"
    mongo_app_username: str = "donna_app"
    mongo_app_password: str = ""
    mongo_auth_source: str = "donna"
    # Optional full override; if set, takes precedence over the parts above.
    mongodb_uri: Optional[str] = None

    # Connection pool (per worker process)
    mongo_max_pool_size: int = 50
    mongo_min_pool_size: int = 5
    mongo_max_idle_time_ms: int = 30000
    mongo_connect_timeout_ms: int = 5000
    mongo_server_selection_timeout_ms: int = 5000
    mongo_wait_queue_timeout_ms: int = 5000

    # Security
    allowed_origins: str = "http://localhost:3000"
    allowed_hosts: str = "*"
    waitlist_rate_limit: str = "5/minute"
    voice_token_rate_limit: str = "10/minute"

    # LiveKit server
    livekit_url: str = "ws://livekit:7880"
    livekit_api_key: str = "devkey"
    livekit_api_secret: str = "devpassword"

    # Sarvam STT / TTS
    sarvam_api_key: str = ""
    sarvam_language: str = "hi-IN"
    sarvam_speaker: str = "pooja"
    sarvam_stt_model: str = "saarika:v2.5"
    sarvam_tts_model: str = "bulbul:v3"

    # LLM (OpenAI-compatible endpoint)
    llm_api_url: str = ""
    llm_api_key: str = ""
    llm_model: str = "mistral"

    @property
    def is_production(self) -> bool:
        return self.environment.strip().lower() == "production"

    @property
    def mongo_uri(self) -> str:
        if self.mongodb_uri:
            return self.mongodb_uri
        user = quote_plus(self.mongo_app_username)
        pwd = quote_plus(self.mongo_app_password)
        return (
            f"mongodb://{user}:{pwd}@{self.mongo_host}:{self.mongo_port}/"
            f"{self.mongo_db_name}?authSource={self.mongo_auth_source}"
        )

    @property
    def origins_list(self) -> list[str]:
        return [o.strip() for o in self.allowed_origins.split(",") if o.strip()]

    @property
    def hosts_list(self) -> list[str]:
        return [h.strip() for h in self.allowed_hosts.split(",") if h.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
