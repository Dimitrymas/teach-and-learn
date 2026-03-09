import pytest
from beanie import PydanticObjectId
from app.repositories.user import UserRepository  # noqa: F401
from app.services.user import UserService  # noqa: F401

from ..mocks.user import mock_db, user_data, user_data_update, user_register, user_register_fail
from app.graphql.types import ResultType # noqa: F401

from app.graphql.types.user import UserType # noqa: F401

from app.models.user import User # noqa: F401
from beanie import PydanticObjectId
from ..mocks.user import mock_db, user_data, user_register, user_register_fail


@pytest.mark.asyncio
async def test_register(mock_db, user_register):
    data = await UserService.register(user_register)
    assert data.result == True
    assert data.data is not None


@pytest.mark.asyncio
async def test_register_fail(mock_db, user_register_fail):
    data = await UserService.register(user_register_fail)
    assert data.result == False


@pytest.mark.asyncio
async def test_login(mock_db, user_register):
    resp = await UserService.register(user_register)
    assert resp.result == True
    assert resp.data is not None

    login_resp = await UserService.login(user_register.email, user_register.password)
    assert login_resp.result == True
    assert login_resp.data is not None
    assert login_resp.data == resp.data


@pytest.mark.asyncio
async def test_login_fail(mock_db, user_register):
    resp = await UserService.register(user_register)
    assert resp.result == True
    assert resp.data is not None

    login_resp = await UserService.login(user_register.email, "wrong_password")
    assert login_resp.result == False
    assert login_resp.data is None


@pytest.mark.asyncio
async def test_get_user_by_id(mock_db, user_data):
    user = await UserRepository.create(user_data)

    resp = await UserService.get(user.id, True)
    assert resp.result == True
    assert resp.data is not None
    assert resp.data.description == user_data.description


@pytest.mark.asyncio
async def test_get_user_by_id_fail(mock_db):
    resp = await UserService.get("60f1b9b3d3b3f3b3b3b3b3b1", True)
    assert resp.result == False
    assert resp.data is None
    assert resp.error == "User not found"

@pytest.mark.asyncio
async def test_user_update(user_data, user_data_update):
    created_user: UserType = await UserRepository.create(user_data)
    resp = await UserService.update(PydanticObjectId("67518ef4556450149d99ee5f"), user_data_update)
    assert resp.result == True
    updated_user = await UserRepository.get(created_user.id)
    assert updated_user is not None
    assert updated_user.description == user_data_update.description

@pytest.mark.asyncio
async def test_add_like_user(user_data):
    user = await UserRepository.create(user_data)
    result = await UserService.toggle_user_like(user.id, PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b1"))
    assert result.result is True
    assert result.message == "Like added successfully"
@pytest.mark.asyncio
async def test_remove_like_user(user_data):
    user = await UserRepository.create(user_data)
    result_add = await UserService.toggle_user_like(user.id, PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b1"))
    result_remove = await UserService.toggle_user_like(user.id, PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b1"))
    assert result_remove.result is True
    assert result_remove.message == "Like removed successfully"
@pytest.mark.asyncio
async def test_add_like_user_notfound(mock_db):
    result = await UserService.toggle_user_like("60f1b9b3d3b3f3b3b3b3b3b1", PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b1"))
    assert result.result is False
    assert result.error == "User not found"
