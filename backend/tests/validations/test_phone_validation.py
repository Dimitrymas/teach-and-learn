import pytest
from app.validation.phone import validate_phone  # noqa: F401
from graphql import GraphQLError

from ..mocks.user import mock_db, user_data


@pytest.mark.asyncio
async def test_validate_phone(mock_db, user_data, phone="+381 67 764 0525"):
    result = validate_phone(phone)
    assert result is not None
    assert result == "+381677640525"


@pytest.mark.asyncio
async def test_validate_phone_fail(mock_db, user_data, phone="+381777777"):
    with pytest.raises(GraphQLError):
        validate_phone(phone)


@pytest.mark.asyncio
async def test_validate_phone_fail2(mock_db, user_data, phone=""):
    with pytest.raises(GraphQLError):
        validate_phone(phone)


@pytest.mark.asyncio
async def test_validate_phone_fail3(mock_db, user_data, phone="123"):
    with pytest.raises(GraphQLError):
        validate_phone(phone)


@pytest.mark.asyncio
async def test_validate_phone_fail4(mock_db, user_data, phone="12345678901234567890"):
    with pytest.raises(GraphQLError):
        validate_phone(phone)


@pytest.mark.asyncio
async def test_validate_phone_fail5(mock_db, user_data, phone="abc"):
    with pytest.raises(GraphQLError):
        validate_phone(phone)
