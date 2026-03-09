from typing import Optional

from beanie import PydanticObjectId

from ..models.user import User


class UserRepository:
    @staticmethod
    async def create(user: User) -> User:
        """Создает нового пользователя и сохраняет его в базе данных."""
        return await User.insert(user)

    @staticmethod
    async def get(user_id: PydanticObjectId) -> Optional[User]:
        """Возвращает пользователя по его ID."""
        return await User.get(user_id)

    @staticmethod
    async def get_by_email(email: str) -> Optional[User]:
        """Возвращает пользователя по его username."""
        return await User.find_one(User.email == email)

    @staticmethod
    async def update(old_user: User, new_user: User) -> User:
        return await old_user.update({"$set": new_user.model_dump()})