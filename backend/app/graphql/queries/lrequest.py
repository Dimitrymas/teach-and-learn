import strawberry

from ..extensions.permissions import IsAuthenticated
from ..context import Context
from ..types import ResultType
from ..types.lrequest import LRequestFullType, LRequestType
from ...services.lrequest import LRequestService
from typing import List


@strawberry.type
class LRequestQuery:

    @strawberry.field(description="Get lrequest full info by their id")
    async def get_full_lrequest_by_id(self, lrequest_id: str) -> ResultType[LRequestFullType]:
        return await LRequestService.get_full(lrequest_id)

    @strawberry.field(description="Get lrequest info by their id")
    async def get_lrequest_by_id(self, lrequest_id: str) -> ResultType[LRequestType]:
        return await LRequestService.get(lrequest_id)

    @strawberry.field(description="Get my lrequests", permission_classes=[IsAuthenticated])
    async def my_lrequests(self, info: strawberry.Info) -> ResultType[List[LRequestFullType]]:
        context: Context = info.context
        return await LRequestService.get_full_by_creator_id(context.user.user_id)

    @strawberry.field(description="Get my lresponses")
    async def my_lresponses(self, info: strawberry.Info) -> ResultType[List[LRequestFullType]]:
        context: Context = info.context
        return await LRequestService.get_full_by_responder_id(context.user.user_id)


    @strawberry.field(description="Search lrequests", permission_classes=[IsAuthenticated])
    async def search_lrequests(
            self,
            tags: List[str],
            online: bool,
            offset: int,
            limit: int,
            info: strawberry.Info,
    ) -> ResultType[List[LRequestFullType]]:
        context: Context = info.context
        return await LRequestService.search(context.user.user_id, online, tags, offset, limit)
