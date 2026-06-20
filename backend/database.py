from __future__ import annotations

import logging

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from backend.config import get_settings

logger = logging.getLogger("donna.database")

_client: AsyncIOMotorClient | None = None


async def connect() -> None:
    """Open the MongoDB connection and ensure indexes exist."""
    global _client
    settings = get_settings()
    _client = AsyncIOMotorClient(
        settings.mongo_uri,
        # Connection pool tuning (per worker process).
        maxPoolSize=settings.mongo_max_pool_size,
        minPoolSize=settings.mongo_min_pool_size,
        maxIdleTimeMS=settings.mongo_max_idle_time_ms,
        waitQueueTimeoutMS=settings.mongo_wait_queue_timeout_ms,
        connectTimeoutMS=settings.mongo_connect_timeout_ms,
        serverSelectionTimeoutMS=settings.mongo_server_selection_timeout_ms,
        retryWrites=True,
        tz_aware=True,
        appname="donna-backend",
    )
    # Fail fast if the database is unreachable / misconfigured.
    await _client.admin.command("ping")
    await _ensure_indexes(_client[settings.mongo_db_name])
    logger.info("Connected to MongoDB")


async def disconnect() -> None:
    global _client
    if _client is not None:
        _client.close()
        _client = None
        logger.info("Disconnected from MongoDB")


def get_database() -> AsyncIOMotorDatabase:
    if _client is None:
        raise RuntimeError("Database not initialized. Call connect() first.")
    return _client[get_settings().mongo_db_name]


async def _ensure_indexes(db: AsyncIOMotorDatabase) -> None:
    # Unique, case-insensitive email so the same address can't be stored twice.
    await db.waitlist.create_index(
        "email",
        unique=True,
        name="uniq_email",
        collation={"locale": "en", "strength": 2},
    )
