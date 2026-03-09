import pytest
from app.models.tag import Tag  # noqa: F401
from app.repositories.tag import TagRepository  # noqa: F401
from beanie import PydanticObjectId

from ..mocks.user import mock_db


@pytest.mark.asyncio
async def test_get_tag(mock_db):
    test_tag = await Tag.find_one()

    tag = await TagRepository.get(test_tag.id)
    assert tag is not None
    assert tag.name == test_tag.name


@pytest.mark.asyncio
async def test_get_tag_fail(mock_db):
    tag = await TagRepository.get(PydanticObjectId())
    assert tag is None


@pytest.mark.asyncio
async def test_get_many_tags(mock_db):
    tags = await Tag.find().to_list()

    tag_ids = [tag.id for tag in tags]
    tags = await TagRepository.get_many(tag_ids)
    assert tags is not None
    assert len(tags) == len(tag_ids)


@pytest.mark.asyncio
async def test_get_many_tags_fail(mock_db):
    tags = await TagRepository.get_many([PydanticObjectId()])
    assert tags is not None
    assert len(tags) == 0


@pytest.mark.asyncio
async def test_get_tag_by_query(mock_db):
    resp = await TagRepository.get_by_query("python")
    assert len(resp) == 1


@pytest.mark.asyncio
async def test_get_tag_by_query_empty(mock_db):
    resp = await TagRepository.get_by_query("")
    assert len(resp) == len(await Tag.find_all().to_list())

@pytest.mark.asyncio
async def test_get_all_tags(mock_db):
    tags = await TagRepository.get_all()
    assert tags is not None
    assert len(tags) == len(await Tag.find_all().to_list())
