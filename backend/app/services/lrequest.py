from datetime import datetime
from typing import List

from beanie import PydanticObjectId

from .tag import TagService
from .user import UserService
from ..extensions.geo import GeoObject
from ..graphql.inputs.lrequest import LRequestCreate, LRequestUpdate
from ..graphql.types import ResultType
from ..graphql.types.lrequest import LRequestFullType, LRequestType
from ..models.lrequest import LRequest
from ..repositories.lrequest import LRequestRepository
from ..repositories.user import UserRepository
from ..validation.object_id import validate_object_id, validate_object_ids


class LRequestService:
    @staticmethod
    async def create(lrequest: LRequestCreate, sender_id: PydanticObjectId) -> ResultType[None]:
        """Creates a new lrequest and stores it in the database"""
        if not await TagService.check_ids_exist(validate_object_ids(lrequest.learn_tag_ids, "Learn tag IDs")):
            return ResultType.fail().with_error("Some of the tags do not exist or are repeated.")
        if not lrequest.online and not lrequest.location:
            return ResultType.fail().with_error("You must specify location for offline meeting")
        lrequest_model = LRequest(
            description=lrequest.description,
            creator_id=sender_id,
            responder_id=None,
            online=lrequest.online,
            location=GeoObject(coordinates=lrequest.location) if lrequest.location else None,
            learn_tag_ids=validate_object_ids(lrequest.learn_tag_ids, "Learn tag IDs"),
            response_time=None,
        )
        await LRequestRepository.create(lrequest_model)
        return ResultType.ok().with_message("LRequest created successfully")

    @staticmethod
    async def get_full(lrequest_id: str) -> ResultType[LRequestFullType]:
        lrequest = await LRequestRepository.get(validate_object_id(lrequest_id, "LRequest ID"))
        if not lrequest:
            return ResultType.fail().with_error("LRequest not found")
        tags = await TagService.get_many(lrequest.learn_tag_ids)

        get_creator = await UserService.get(lrequest.creator_id, self=False)

        creator = get_creator.data

        if lrequest.responder_id:
            get_responder = await UserService.get(lrequest.responder_id, self=False)

            responder = get_responder.data
        else:
            responder = None

        lrequest_full_type = LRequestFullType.from_orm(lrequest, creator, responder, tags)

        return ResultType.ok().with_data(lrequest_full_type)

    @staticmethod
    async def get_full_by_creator_id(creator_id: PydanticObjectId) -> ResultType[List[LRequestFullType]]:
        lrequests = await LRequestRepository.get_by_creator_id(creator_id)

        get_creator = await UserService.get(creator_id, self=False)
        creator = get_creator.data

        lrequests_full_type = []
        for lrequest in lrequests:
            tags = await TagService.get_many(lrequest.learn_tag_ids)

            if lrequest.responder_id:
                get_responder = await UserService.get(lrequest.responder_id, self=False)

                responder = get_responder.data
            else:
                responder = None

            lrequest_full_type = LRequestFullType.from_orm(lrequest, creator, responder, tags)
            lrequests_full_type.append(lrequest_full_type)

        return ResultType.ok().with_data(lrequests_full_type)

    @staticmethod
    async def get_full_by_responder_id(responder_id: PydanticObjectId) -> ResultType[List[LRequestFullType]]:
        lrequests = await LRequestRepository.get_by_responder_id(responder_id)

        get_responder = await UserService.get(responder_id, self=False)
        responder = get_responder.data

        lrequests_full_type = []
        for lrequest in lrequests:
            tags = await TagService.get_many(lrequest.learn_tag_ids)

            get_creator = await UserService.get(lrequest.creator_id, self=False)
            creator = get_creator.data

            lrequest_full_type = LRequestFullType.from_orm(lrequest, creator, responder, tags)
            lrequests_full_type.append(lrequest_full_type)

        return ResultType.ok().with_data(lrequests_full_type)

    @staticmethod
    async def get(lrequest_id: str) -> ResultType[LRequestType]:
        lrequest = await LRequestRepository.get(validate_object_id(lrequest_id, "LRequest ID"))
        if not lrequest:
            return ResultType.fail().with_error("LRequest not found")
        lrequest_type = LRequestType.from_orm(lrequest)

        return ResultType.ok().with_data(lrequest_type)

    @staticmethod
    async def update(user_id: PydanticObjectId, lrequest: LRequestUpdate) -> ResultType[None]:
        existing_lrequest = await LRequestRepository.get(validate_object_id(lrequest.id, "LRequest ID"))
        if not existing_lrequest:
            return ResultType.fail().with_error("LRequest not found")
        if existing_lrequest.creator_id != user_id:
            return ResultType.fail().with_error("You are not the creator of this request")
        if not await TagService.check_ids_exist(validate_object_ids(lrequest.learn_tag_ids, "Learn tag IDs")):
            return ResultType.fail().with_error("Some of the tags do not exist or are repeated.")
        if not lrequest.online and not lrequest.location:
            return ResultType.fail().with_error("You must specify location for offline meeting")
        if existing_lrequest.responder_id:
            return ResultType.fail().with_error("You cannot update a request that has a responder")

        lrequest_model = LRequest(
            description=lrequest.description,
            creator_id=user_id,
            responder_id=None,
            online=lrequest.online,
            location=GeoObject(coordinates=lrequest.location) if lrequest.location else None,
            learn_tag_ids=lrequest.learn_tag_ids,
            response_time=None,
        )
        await LRequestRepository.update(existing_lrequest, lrequest_model)
        return ResultType.ok().with_message("LRequest updated successfully")

    @staticmethod
    async def delete(lrequest_id: str, user_id: PydanticObjectId) -> ResultType[None]:
        deleted = await LRequestRepository.delete(validate_object_id(lrequest_id, "LRequest ID"), user_id)
        if not deleted:
            return ResultType.fail().with_error("LRequest not found")
        return ResultType.ok().with_message("LRequest deleted successfully")

    @staticmethod
    async def renew(lrequest_id_str: str, user_id: PydanticObjectId) -> ResultType[None]:
        lrequest_id = validate_object_id(lrequest_id_str, "LRequest ID")
        lrequest = await LRequestRepository.get(lrequest_id)
        if not lrequest:
            return ResultType.fail().with_error("LRequest not found")
        if not lrequest.creator_id == user_id:
            return ResultType.fail().with_error("You don't have permission for this action")
        lrequest_model = LRequest(
            description=lrequest.description,
            creator_id=lrequest.creator_id,
            responder_id=None,
            online=lrequest.online,
            location=lrequest.location,
            learn_tag_ids=lrequest.learn_tag_ids,
            response_time=None,
        )
        renewed = await LRequestRepository.create(lrequest_model)
        return ResultType.ok().with_message("Renewed successfully")

    @staticmethod
    async def search(
            user_id: PydanticObjectId,
            online: bool,
            tag_ids_str: List[str],
            offset: int,
            limit: int
    ) -> ResultType[List[LRequestFullType]]:
        tag_ids = validate_object_ids(tag_ids_str, "Tag IDs")
        searcher = await UserRepository.get(user_id)
        if not online and not searcher.location:
            return ResultType.fail().with_error("To find offline requests, please set your location in the profile")
        searcher_tag_ids = searcher.tag_ids
        searcher_location = searcher.location
        lrequests: List[LRequest] = await LRequestRepository.search(tag_ids, online, searcher_location,
                                                                    searcher_tag_ids, offset, limit)

        data = []
        for lrequest in lrequests:
            tags = await TagService.get_many(lrequest.learn_tag_ids)
            creator = await UserService.get(lrequest.creator_id, self=False)
            data.append(LRequestFullType.from_orm(lrequest, creator.data, None, tags))

        return ResultType.ok().with_data(data)

    @staticmethod
    async def respond(lrequest_id: str, user_id: PydanticObjectId) -> ResultType[None]:
        lrequest = await LRequestRepository.get(validate_object_id(lrequest_id, "LRequest ID"))
        if not lrequest:
            return ResultType.fail().with_error("LRequest not found")
        lrequest_model = LRequest(
            description=lrequest.description,
            creator_id=lrequest.creator_id,
            responder_id=user_id,
            online=lrequest.online,
            location=lrequest.location,
            learn_tag_ids=lrequest.learn_tag_ids,
            response_time=datetime.now(),
        )
        await LRequestRepository.update(lrequest, lrequest_model)
        return ResultType.ok().with_message("Responded successfully")