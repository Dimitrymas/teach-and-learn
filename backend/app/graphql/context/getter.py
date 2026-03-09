from starlette.requests import Request

from . import Context


def context_getter(request: Request) -> Context:
    user = request.state.user  # Предположим, вы уже установили пользователя в состоянии
    return Context(user=user, request=request)
