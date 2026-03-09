import strawberry
from ..context import Context

from ..context import Context
from ..extensions.permissions import IsAuthenticated
from ..inputs.user import UserRegisterInput, UserUpdateInput
from ..types import ResultType
from ...services.user import UserService


@strawberry.type(name="UserMutation", description="User mutations")
class UserMutation:
    @strawberry.mutation(description="Register user mutation")
    async def register_user(
            self,
            user: UserRegisterInput
    ) -> ResultType[str]:
        return await UserService.register(user.to_pydantic())

    @strawberry.mutation(description="Update account info", permission_classes=[IsAuthenticated])
    async def update_user(
            self,
            user_new: UserUpdateInput,
            info: strawberry.Info,
    ) -> ResultType[None]:
        context: Context = info.context
        return await UserService.update(context.user.user_id, user_new.to_pydantic())


    @strawberry.mutation(description="Like user mutation")
    async def toggle_user_like(
            self,
            user_id: str,
            info: strawberry.Info
    ) -> ResultType[None]:
        context: Context = info.context
        return await UserService.toggle_user_like(user_id, context.user.user_id)
