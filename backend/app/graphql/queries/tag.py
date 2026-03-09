from typing import List

import strawberry

from ..types import ResultType
from ..types.tag import TagType
from ...services.tag import TagService


@strawberry.type
class TagQuery:
    @strawberry.field(description="Get tag by query")
    async def get_tag_by_query(
            self,
            query: str
    ) -> ResultType[List[TagType]]:
        return await TagService.get_by_query(query)

    @strawberry.field(description="Get all tags")
    async def get_all_tags(
            self
    ) -> ResultType[List[TagType]]:
        return await TagService.get_all()
