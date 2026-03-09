from typing import List

from beanie import PydanticObjectId

from ..graphql.types import ResultType
from ..graphql.types.tag import TagType
from ..models.tag import Tag
from ..repositories.tag import TagRepository


class TagService:
    @staticmethod
    async def check_ids_exist(tag_ids: List[PydanticObjectId]) -> bool:
        tags = await TagRepository.get_many(tag_ids)
        return len(tags) == len(tag_ids)

    @staticmethod
    async def get_many(tag_ids: List[PydanticObjectId]) -> List[Tag]:
        return await TagRepository.get_many(tag_ids)

    @staticmethod
    async def get_by_query(query: str) -> ResultType[List[TagType]]:
        if not query:
            return ResultType.ok().with_data([])
        tags = await TagRepository.get_by_query(query)
        return ResultType.ok().with_data(
            [TagType.from_orm(tag) for tag in tags]
        )

    @staticmethod
    async def get_all() -> ResultType[List[TagType]]:
        tags = await TagRepository.get_all()
        return ResultType.ok().with_data(
            [TagType.from_orm(tag) for tag in tags]
        )