from datetime import datetime, timezone
from typing import List, Optional

from beanie import Document, PydanticObjectId
from pydantic import Field

from ..extensions.geo import GeoObject


class User(Document):
    """
    Модель пользователя для базы данных MongoDB.
    """

    password: str
    first_name: str
    last_name: str
    email: str
    birthday_date: datetime
    description: str
    tag_ids: List[PydanticObjectId]
    location: Optional[GeoObject]
    contact_info: str
    likes: List[PydanticObjectId]

    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc),
    )

    class Settings:
        """Настройки для коллекции MongoDB."""
        collection = "users"  # Название коллекции в MongoDB
        indexes = [
            [("email", 1)],
        ]
