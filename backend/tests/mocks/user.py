from datetime import datetime

import pytest_asyncio
from app.extensions.geo import GeoObject  # noqa: F401
from app.graphql.inputs.user import UserRegister, UserUpdate   # noqa: F401
from app.models.tag import Tag  # noqa: F401
from app.models.user import User  # noqa: F401
from app.utils.auth import AuthUtils  # noqa: F401
from beanie import PydanticObjectId

from . import mock_db


@pytest_asyncio.fixture
async def user_data(mock_db):
    """Асинхронная фикстура, зависящая от mock_db, создающая User."""

    return User(id="67518ef4556450149d99ee5f",
        first_name="Test",
                last_name="User",
                password=AuthUtils.hash_password("password"),
                email="test.user@mail.com",
                tag_ids=[PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b1"),
                         PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b2"),
                         PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b3")],
                location=GeoObject(coordinates=(19.83694, 45.25167)),
                contact_info="Contact info",
                description="Fine descr",
                birthday_date=datetime.now(),
                likes = ["60f1b9b3d3b3f3b3b3b3b3b3"],
                )


@pytest_asyncio.fixture
async def user_register(mock_db):
    tags = await Tag.find_all().to_list()
    return UserRegister(
        email="string@string.string",
        password="string",
        first_name="string",
        last_name="string",
        age=20,
        description="123456789012345678901",
        location=(19.83694, 45.25167),
        contact_info="Contact info",
        tag_ids=[str(tag.id) for tag in tags[:10]],
    )


@pytest_asyncio.fixture
async def user_register_fail(mock_db):
    return UserRegister(
        email="s@a.a",
        password="s",
        first_name="s",
        last_name="s",
        age=20,
        description="123456789012345678901",
        contact_info="Contact info",
        tag_ids=[str(PydanticObjectId()) for _ in range(10)],
    )


@pytest_asyncio.fixture
async def user_data_update_repo(mock_db):
    tags = await Tag.find_all().to_list()
    return User(email="string@string.string",
                password="string",
                first_name="string",
                last_name="string",
                birthday_date=datetime.now(),
                description="123456789012345678901",
                location=GeoObject(coordinates=(19.83694, 45.25167)),
                contact_info="Contact info",
                tag_ids=[str(tag.id) for tag in tags[:10]],
                likes=["60f1b9b3d3b3f3b3b3b3b3b3"],
                )


@pytest_asyncio.fixture
async def user_data_update(mock_db):
    tags = await Tag.find_all().to_list()
    return UserUpdate(
        id="67518ef4556450149d99ee5f",
        first_name="number",
        last_name="number",
        description="123456789012345678901 lorem ipsum",
        location=(9.83694, 45.25167),
        contact_info="Contact info",
        tag_ids=[str(tag.id) for tag in tags[:10]],
        likes=["60f1b9b3d3b3f3b3b3b3b3b3"],
    )
