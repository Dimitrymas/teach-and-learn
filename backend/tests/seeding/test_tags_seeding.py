import pytest
from app.models.tag import Tag  # noqa: F401

from ..mocks import mock_db


@pytest.mark.asyncio
async def test_tags_seeding(mock_db):
    assert await Tag.count() != 0
