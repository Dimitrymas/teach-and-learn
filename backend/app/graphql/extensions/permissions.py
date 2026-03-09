import typing

from strawberry import BasePermission, Info

from ...models.user import User


class IsAuthenticated(BasePermission):
    message = "User is not authorised."
    error_extensions = {"code": 401}

    def has_permission(
            self, source: typing.Any, info: Info, **kwargs
    ) -> bool:
        user: User = info.context.user
        if user:
            return True
        return False
