import pytest
from app.models.tag import Tag  # noqa: F401
from app.services.tag import TagService  # noqa: F401
from beanie import PydanticObjectId

from ..mocks import mock_db


@pytest.mark.asyncio
async def test_get_many_tags(mock_db):
    test_tag = await Tag.find_one()

    tag = await TagService.get_many([test_tag.id])
    assert tag is not None
    assert tag[0].name == test_tag.name


@pytest.mark.asyncio
async def test_get_many_tags_fail(mock_db):
    tag = await TagService.get_many([PydanticObjectId()])
    assert tag is not None
    assert len(tag) == 0


@pytest.mark.asyncio
async def test_check_ids_exist(mock_db):
    test_tag = await Tag.find_one()
    is_exist = await TagService.check_ids_exist([test_tag.id])
    assert is_exist == True


@pytest.mark.asyncio
async def test_check_ids_exist_fail(mock_db):
    is_exist = await TagService.check_ids_exist([PydanticObjectId()])
    assert is_exist == False


@pytest.mark.asyncio
async def test_get_tag_by_query_fail(mock_db):
    resp = await TagService.get_by_query("test")
    assert resp.result == True
    assert len(resp.data) == 0


@pytest.mark.asyncio
async def test_get_tag_by_query(mock_db):
    resp = await TagService.get_by_query("python")
    assert resp.result == True
    assert len(resp.data) == 1


@pytest.mark.asyncio
async def test_get_tag_by_query_empty(mock_db):
    resp = await TagService.get_by_query("")
    assert resp.result == True
    assert len(resp.data) == 0

@pytest.mark.asyncio
async def test_get_all_tags(mock_db):
    test_tag = await Tag.find_one()

    tags = await TagService.get_all()
    assert tags is not None
    assert tags.data[0].name == test_tag.name

