from datetime import datetime, timezone

from beanie import Document
from pydantic import Field


class Tag(Document):
    """
    Model of tag in MongoDB
    """
    name: str
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc),
    )

    class Settings:
        """Collection name MongoDB."""
        collection = "tags"
        indexes = [
            "name"
        ]
