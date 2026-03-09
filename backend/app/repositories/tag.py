from typing import List, Optional

from beanie import PydanticObjectId

from ..models.tag import Tag


class TagRepository:
    @staticmethod
    async def get(tag_id: PydanticObjectId) -> Optional[Tag]:
        return await Tag.get(tag_id)

    @staticmethod
    async def get_many(tag_ids: list[PydanticObjectId]) -> List[Tag]:
        query = {"_id": {"$in": tag_ids}}
        return await Tag.find(query).to_list()

    @staticmethod
    async def get_by_query(query: str) -> List[Tag]:
        query = {"name": {"$regex": query.lower(), "$options": "i"}}
        return await Tag.find(query).to_list()

    @staticmethod
    async def get_all() -> List[Tag]:
        return await Tag.find().to_list()