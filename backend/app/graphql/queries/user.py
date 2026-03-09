import strawberry

from ..context import Context
from ..extensions.permissions import IsAuthenticated
from ..types.user import UserType
from ...graphql.types import ResultType
from ...services.user import UserService
from ...validation.object_id import validate_object_id


@strawberry.type
class UserQuery:
    @strawberry.field(description="Login user query")
    async def login_user(
            self,
            email: str,
            password: str,
    ) -> ResultType[str]:
        return await UserService.login(email, password)

    @strawberry.field(permission_classes=[IsAuthenticated])
    async def get_me(
            self,
            info: strawberry.Info,
    ) -> ResultType[UserType]:
        context: Context = info.context
        return await UserService.get(context.user.user_id, self=True)

    @strawberry.field(description="Get user by their id")
    async def get_user_by_id(self, user_id: str) -> ResultType[UserType]:
        return await UserService.get(validate_object_id(user_id, "User ID"), self=False)
