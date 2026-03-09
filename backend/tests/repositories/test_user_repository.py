import pytest

from app.models.user import User  # noqa: F401
from app.repositories.user import UserRepository  # noqa: F401
from tests.mocks.user import mock_db, user_data, user_data_update_repo  # noqa: F401


@pytest.mark.asyncio
async def test_create_user(user_data: User):
    """Тест на создание пользователя после полной инициализации базы данных."""
    user: User = await UserRepository.create(user_data)
    assert user.id is not None
    assert user.email == user_data.email


@pytest.mark.asyncio
async def test_get_user_by_id(user_data: User):
    """Тест на получение пользователя по его ID."""
    user: User = await UserRepository.create(user_data)
    found_user = await UserRepository.get(user.id)
    assert found_user is not None
    assert found_user.email == user_data.email


@pytest.mark.asyncio
async def test_get_user_by_email(user_data: User):
    """Тест на получение пользователя по его username."""
    await UserRepository.create(user_data)
    found_user: User = await UserRepository.get_by_email("test.user@mail.com")
    assert found_user is not None
    assert found_user.email == user_data.email

@pytest.mark.asyncio
async def test_update_user(user_data: User, user_data_update_repo: User):
    """Тест на обновление user."""
    user: User = await UserRepository.create(user_data)
    user_updated: User = await UserRepository.update(user, user_data_update_repo)
    assert user_updated is not None
    assert user_updated.description == user_data_update_repo.description
