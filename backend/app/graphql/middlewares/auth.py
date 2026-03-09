from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request

from ...utils.auth import AuthUtils


class AuthMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        token = request.headers.get("Authorization", "").replace("Bearer ", "")
        user = AuthUtils.get_user_from_token(token) if token else None

        request.state.user = user
        return await call_next(request)
