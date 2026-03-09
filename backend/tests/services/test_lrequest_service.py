import pytest
from app.graphql.types import ResultType  # noqa: F401
from app.services.lrequest import LRequestService  # noqa: F401
from beanie import PydanticObjectId

from ..mocks.user import user_data # noqa: F401
from ..mocks.lrequest import mock_db, lrequest_data, lrequest_data_with_responder_id, lrequest_data_create, lrequest_data_create_fail, lrequest_data_update # noqa: F401
from app.graphql.types.lrequest import LRequestType # noqa: F401

from app.repositories.lrequest import LRequestRepository # noqa: F401

from app.repositories.user import UserRepository # noqa: F401

from app.models.lrequest import LRequest # noqa: F401

from app.models.lrequest import LRequest # noqa: F401
from app.repositories.user import UserRepository # noqa: F401


@pytest.mark.asyncio
async def test_lrequest_create(lrequest_data_create, sender_id="60f1b9b3d3b3f3b3b3b3b3b0"):
    result: ResultType[LRequestType] = await LRequestService.create(lrequest_data_create, sender_id)
    assert result is not None
    assert result.result is True

@pytest.mark.asyncio
async def test_lrequest_create_fail(lrequest_data_create_fail, sender_id="60f1b9b3d3b3f3b3b3b3b3b0"):
    result: ResultType[LRequestType] = await LRequestService.create(lrequest_data_create_fail, sender_id)
    assert result.result is False
    assert result.error == "You must specify location for offline meeting"

@pytest.mark.asyncio
async def test_lrequest_update(lrequest_data, lrequest_data_update):
    created_lrequest: ResultType[LRequestType] = await LRequestRepository.create(lrequest_data)
    resp = await LRequestService.update(PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b3"), lrequest_data_update)
    assert resp.result == True
    updated_lrequest = await LRequestRepository.get(created_lrequest.id)
    assert updated_lrequest is not None
    assert updated_lrequest.description == lrequest_data_update.description


@pytest.mark.asyncio
async def test_get_lrequest_by_id(mock_db, lrequest_data):
    lrequest = await LRequestRepository.create(lrequest_data)

    resp = await LRequestService.get(str(lrequest.id))
    assert resp.result == True
    assert resp.data is not None
    assert resp.data.description == lrequest_data.description


@pytest.mark.asyncio
async def test_get_lrequest_by_id_fail(mock_db):
    resp = await LRequestService.get("60f1b9b3d3b3f3b3b3b3b3b1")
    assert resp.result == False
    assert resp.data is None

@pytest.mark.asyncio
async def test_get_lrequests_by_creator_id(mock_db, lrequest_data):
    lrequest = await LRequestRepository.create(lrequest_data)

    resp = await LRequestService.get_full_by_creator_id(lrequest.creator_id)
    assert resp.result == True
    assert resp.data is not None
    assert resp.data[0].description == lrequest_data.description


@pytest.mark.asyncio
async def test_get_lrequests_by_creator_id_fail(mock_db, lrequest_data):
    resp = await LRequestService.get_full_by_creator_id(PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b7"))
    assert len(resp.data) == 0

@pytest.mark.asyncio
async def test_get_lrequests_by_responder_id(mock_db, lrequest_data_with_responder_id):
    lrequest = await LRequestRepository.create(lrequest_data_with_responder_id)

    resp = await LRequestService.get_full_by_responder_id(lrequest.responder_id)
    assert resp.result == True
    assert resp.data is not None
    assert resp.data[0].description == lrequest_data_with_responder_id.description


@pytest.mark.asyncio
async def test_get_lrequests_by_responder_id_fail(mock_db, lrequest_data):
    resp = await LRequestService.get_full_by_responder_id(PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b7"))
    assert len(resp.data) == 0

@pytest.mark.asyncio
async def test_bid_delete(lrequest_data):
    result = await LRequestRepository.create(lrequest_data)
    r = await LRequestService.delete(result.id, PydanticObjectId("60f1b9b3d3b3f3b3b3b3b3b3"))
    assert r.error is None
    deleted_bid = await LRequestRepository.get(result.id)
    assert deleted_bid is None

@pytest.mark.asyncio
async def test_bid_delete_fail(mock_db):
    deleted_bid = await LRequestService.delete("60f1b9b3d3b3f3b3b3b3b3b0", "")
    assert deleted_bid.result is False
    assert deleted_bid.error == "LRequest not found"

@pytest.mark.asyncio
async def test_lrequest_renew(lrequest_data: LRequest, user_data):
    user = await UserRepository.create(user_data)
    lrequest_data.creator_id = user.id
    lrequest = await LRequestRepository.create(lrequest_data)
    result = await LRequestService.renew(lrequest.id, user.id)
    assert result.result is True
    assert result.message == "Renewed successfully"

@pytest.mark.asyncio
async def test_lrequest_renew_notfound(mock_db):
    result = await LRequestService.renew("60f1b9b3d3b3f3b3b3b3b3b0", "")
    assert result.result is False
    assert result.error == "LRequest not found"

@pytest.mark.asyncio
async def test_lrequest_notcreator(lrequest_data: LRequest):
    lrequest = await LRequestRepository.create(lrequest_data)
    result = await LRequestService.renew(lrequest.id, "60f1b9b3d3b3f3b3b3b3b3b0")
    assert result.result is False
    assert result.error == "You don't have permission for this action"


@pytest.mark.asyncio
async def test_lrequest_respond(lrequest_data: LRequest, user_data):
    user = await UserRepository.create(user_data)
    lrequest = await LRequestRepository.create(lrequest_data)
    result = await LRequestService.respond(lrequest.id, user.id)
    assert result.result is True
    assert result.message == "Responded successfully"

@pytest.mark.asyncio
async def test_lrequest_respond_notfound(mock_db):
    result = await LRequestService.respond("60f1b9b3d3b3f3b3b3b3b3b0", "")
    assert result.result is False
    assert result.error == "LRequest not found"
