import pytest_asyncio
from app.migrations.tags_seeding import seed_tags  # noqa: F401
from app.models.user import User  # noqa: F401
from app.models.lrequest import LRequest  # noqa: F401
from beanie import init_beanie
from mongomock_motor import AsyncMongoMockClient

from app.models.tag import Tag # noqa: F401


@pytest_asyncio.fixture(loop_scope="function")
async def mock_db():
    """
    Асинхронная фикстура, зависящая создающая мокнутую базу.
    """
    client = AsyncMongoMockClient()
    db = client.get_database("test_db")
    await init_beanie(database=db, document_models=[User, Tag, LRequest])
    await seed_tags()
    yield db
    await client.drop_database("test_db")
