import strawberry

from ..context import Context
from ..extensions.permissions import IsAuthenticated
from ..inputs.lrequest import LRequestCreateInput, LRequestUpdateInput
from ..types import ResultType
from ...services.lrequest import LRequestService


@strawberry.type(name="LRequestMutation", description="LRequest mutations")
class LRequestMutation:
    @strawberry.mutation(description="Create lrequest mutation", permission_classes=[IsAuthenticated])
    async def create_lrequest(
            self,
            lrequest: LRequestCreateInput,
            info: strawberry.Info,
    ) -> ResultType[None]:
        context: Context = info.context
        return await LRequestService.create(lrequest.to_pydantic(), context.user.user_id)

    @strawberry.mutation(description="Update lrequest mutation", permission_classes=[IsAuthenticated])
    async def update_lrequest(
            self,
            lrequest: LRequestUpdateInput,
            info: strawberry.Info,
    ) -> ResultType[None]:
        context: Context = info.context
        return await LRequestService.update(context.user.user_id, lrequest.to_pydantic())


    @strawberry.mutation(description="Delete lrequest mutation", permission_classes=[IsAuthenticated])
    async def delete_lrequest(
            self,
            lrequest_id: str,
            info: strawberry.Info
    ) -> ResultType[None]:
        context: Context = info.context
        return await LRequestService.delete(lrequest_id, context.user.user_id)

    @strawberry.mutation(description="Renew lrequest mutation", permission_classes=[IsAuthenticated])
    async def renew_lrequest(
            self,
            lrequest_id: str,
            info: strawberry.Info
    ) -> ResultType[None]:
        context: Context = info.context
        return await LRequestService.renew(lrequest_id, context.user.user_id)

    @strawberry.mutation(description="Respond lrequest mutation", permission_classes=[IsAuthenticated])
    async def respond_lrequest(
            self,
            lrequest_id: str,
            info: strawberry.Info
    ) -> ResultType[None]:
        context: Context = info.context
        return await LRequestService.respond(lrequest_id, context.user.user_id)
