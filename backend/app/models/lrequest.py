from datetime import datetime, timezone
from typing import List, Optional
from beanie import Document, PydanticObjectId
from pydantic import Field

from ..extensions.geo import GeoObject


class LRequest(Document):
    """
    Модель заявки на учебу для базы данных MongoDB.
    """

    description: str
    creator_id: PydanticObjectId
    responder_id: Optional[PydanticObjectId]
    online: bool
    location: Optional[GeoObject]
    learn_tag_ids: List[PydanticObjectId]
    response_time: Optional[datetime]

    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc),
    )

    class Settings:
        """Настройки для коллекции MongoDB."""
        collection = "lrequests"  # Название коллекции в MongoDB
        indexes = [
            # Поле responder_id для фильтрации по None
            "responder_id",
            # Поле learn_tag_ids для фильтрации по тегам
            "learn_tag_ids",
            # Поле creator_id для связи с коллекцией User
            "creator_id",
            # Композитный индекс для улучшения фильтрации по responder_id и learn_tag_ids
            [("responder_id", 1), ("learn_tag_ids", 1)],  # 1 означает сортировку по возрастанию
            # Геоиндекс для location
            [("location", "2dsphere")],  # Указываем '2dsphere' для геоданных
        ]

