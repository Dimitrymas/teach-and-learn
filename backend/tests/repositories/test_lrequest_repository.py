import pytest
from app.graphql.inputs.lrequest import LRequestUpdate  # noqa: F401
from app.models.lrequest import LRequest  # noqa: F401
from app.models.user import User  # noqa: F401
from app.repositories.lrequest import LRequestRepository  # noqa: F401

from ..mocks.lrequest import lrequest_data, lrequest_data_update_repo, \
    lrequest_data_with_responder_id, mock_db  # noqa: F401


@pytest.mark.asyncio
async def test_create_lrequest(lrequest_data: LRequest):
    lrequest: LRequest = await LRequestRepository.create(lrequest_data)
    assert lrequest is not None
    assert lrequest.description == lrequest_data.description


@pytest.mark.asyncio
async def test_get_lrequest_by_id(lrequest_data: LRequest, ):
    """Тест на получение lrequest по его ID."""
    lrequest: LRequest = await LRequestRepository.create(lrequest_data)
    found_lrequest = await LRequestRepository.get(lrequest.id)
    assert found_lrequest is not None
    assert found_lrequest.description == lrequest_data.description


@pytest.mark.asyncio
async def test_get_lrequests_by_creator_id(lrequest_data: LRequest, ):
    """Тест на получение lrequest по creator_id."""
    lrequest: LRequest = await LRequestRepository.create(lrequest_data)
    found_lrequests = await LRequestRepository.get_by_creator_id(lrequest.creator_id)
    assert found_lrequests is not None
    assert found_lrequests[0].description == lrequest_data.description


@pytest.mark.asyncio
async def test_get_lrequests_by_responder_id(lrequest_data_with_responder_id: LRequest, ):
    """Тест на получение lrequest по responder_id."""
    lrequest: LRequest = await LRequestRepository.create(lrequest_data_with_responder_id)
    found_lrequests = await LRequestRepository.get_by_responder_id(lrequest.responder_id)
    assert found_lrequests is not None
    assert found_lrequests[0].description == lrequest_data_with_responder_id.description


@pytest.mark.asyncio
async def test_update_lrequest(lrequest_data: LRequest, lrequest_data_update_repo: LRequest):
    """Тест на обновление lrequest."""
    lrequest: LRequest = await LRequestRepository.create(lrequest_data)
    lrequest_updated: LRequest = await LRequestRepository.update(lrequest, lrequest_data_update_repo)
    assert lrequest_updated is not None
    assert lrequest_updated.description == lrequest_data_update_repo.description
