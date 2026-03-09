import logging
from typing import Optional

import jwt
from bcrypt import checkpw, gensalt, hashpw
from beanie import PydanticObjectId

from ..config import Config
from ..graphql.context.user_context import UserContext


class AuthUtils:
    """Класс для работы с аутентификацией пользователей."""

    @staticmethod
    def hash_password(password: str) -> str:
        """Хэшировать пароль."""

        salt = gensalt()
        hashed_password = hashpw(password.encode(), salt)
        return hashed_password.decode()

    @staticmethod
    def verify_password(password: str, hashed_password: str) -> bool:
        """Проверить пароль на соответствие хэшу."""

        return checkpw(password.encode(), hashed_password.encode())

    @staticmethod
    def create_token(user_id: PydanticObjectId) -> str:
        """Создать токен для пользователя."""

        token: str = jwt.encode({"user_id": str(user_id)},
                                Config.APP_SECRET_KEY, algorithm="HS256")
        return token

    @staticmethod
    def decode_token(token: str) -> UserContext:
        """Декодировать токен и получить информацию о пользователе."""

        decoded_token = jwt.decode(token, key=Config.APP_SECRET_KEY, algorithms=["HS256"])
        return UserContext.model_validate(decoded_token)

    @staticmethod
    def get_user_from_token(token: str) -> Optional[UserContext]:
        """Получить информацию о пользователе из токена."""

        try:
            return AuthUtils.decode_token(token)
        except jwt.ExpiredSignatureError:
            logging.error(f"Token has expired: {token}")
            return None
        except jwt.InvalidTokenError:
            logging.error(f"Invalid token: {token}")
            return None
        except Exception as e:
            logging.error(f"Error while decoding token: {e}")
            return None
