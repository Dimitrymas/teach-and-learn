import pytest_asyncio
from app.extensions.geo import GeoObject  # noqa: F401
from app.graphql.inputs.lrequest import LRequestCreate, LRequestUpdate  # noqa: F401; noqa: F401
from app.models.lrequest import LRequest  # noqa: F401
from app.models.tag import Tag  # noqa: F401
from app.utils.auth import AuthUtils  # noqa: F401
from beanie import PydanticObjectId

from . import mock_db


@pytest_asyncio.fixture
async def lrequest_data(mock_db):
    """An asynchronous fixture that depends on mock_db to create a LRequest."""

    tags = await Tag.find_all().to_list()
    return LRequest(
        id=PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b1"),
        description="Description for the test lrequest",
                    creator_id=PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b3"),
                    responder_id=None,
                    online=True,
                    location=GeoObject(coordinates=(19.83694, 45.25167)),
                    learn_tag_ids=[tag.id for tag in tags[:10]],
                    response_time=None,
                    )

@pytest_asyncio.fixture
async def lrequest_data_with_responder_id(mock_db):
    """An asynchronous fixture that depends on mock_db to create a LRequest."""

    tags = await Tag.find_all().to_list()
    return LRequest(
        id=PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b2"),
        description="Description for the test lrequest",
                    creator_id=PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b3"),
                    responder_id=PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b4"),
                    online=True,
                    location=GeoObject(coordinates=(19.83694, 45.25167)),
                    learn_tag_ids=[tag.id for tag in tags[:10]],
                    response_time=None,
                    )

@pytest_asyncio.fixture
async def lrequest_data_update_repo(mock_db):
    tags = await Tag.find_all().to_list()
    return LRequest(description="New",
                    creator_id=PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b3"),
                    responder_id=None,
                    online=True,
                    location=GeoObject(coordinates=(19.83694, 45.25167)),
                    learn_tag_ids=[tag.id for tag in tags[:10]],
                    response_time=None,
                    )


@pytest_asyncio.fixture
async def lrequest_data_create(mock_db):
    tags = await Tag.find_all().to_list()
    return LRequestCreate(
        description="Description for the test lrequest create",
        online=True,
        learn_tag_ids=[str(tag.id) for tag in tags[:10]]
    )


@pytest_asyncio.fixture
async def lrequest_data_create_fail(mock_db):
    tags = await Tag.find_all().to_list()
    return LRequestCreate(
        description="Description for the test lrequest create",
        online=False,
        location=None,
        learn_tag_ids=[str(tag.id) for tag in tags[:10]]
    )

@pytest_asyncio.fixture
async def lrequest_data_update(mock_db):
    tags = await Tag.find_all().to_list()
    return LRequestUpdate(
        id="60f1b9b3d3b3f3b3b3b3b3b1",
        description="Updated description",
        online=True,
        location=None,
        learn_tag_ids=[str(tag.id) for tag in tags[:10]]
    )
