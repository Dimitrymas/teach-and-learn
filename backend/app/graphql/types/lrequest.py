from typing import List, Optional, Tuple

import strawberry

from .tag import TagType
from .user import UserType
from ...models.lrequest import LRequest
from ...models.tag import Tag


@strawberry.type(description="LRequest type")
class LRequestType:
    """LRequest type for GraphQL"""
    id: str
    description: str
    creator_id: str
    responder_id: Optional[str]
    online: bool
    location: Optional[Tuple[float, float]]
    learn_tag_ids: List[str]
    response_time: Optional[int]

    @staticmethod
    def from_orm(lrequest: LRequest) -> 'LRequestType':
        return LRequestType(
            id=str(lrequest.id),
            description=lrequest.description,
            creator_id=str(lrequest.creator_id),
            responder_id=lrequest.responder_id,
            online=lrequest.online,
            location=lrequest.location.coordinates if lrequest.location else None,
            learn_tag_ids=list(map(str, lrequest.learn_tag_ids)),
            response_time=int(lrequest.response_time.timestamp())  if lrequest.response_time else None,
        )


@strawberry.type(description="LRequest full info type")
class LRequestFullType:
    """LRequest full info type for GraphQL"""
    id: str
    description: str
    creator: UserType
    responder: Optional[UserType]
    online: bool
    location: Optional[Tuple[float, float]]
    learn_tags: List[TagType]
    response_time: Optional[int]

    @staticmethod
    def from_orm(
            lrequest: LRequest,
            creator: UserType,
            responder: Optional[UserType],
            tags: List[Tag]
    ) -> 'LRequestFullType':
        return LRequestFullType(
            id=str(lrequest.id),
            description=lrequest.description,
            creator=creator,
            responder=responder,
            online=lrequest.online,
            location=lrequest.location.coordinates if lrequest.location else None,
            learn_tags=[TagType.from_orm(tag) for tag in tags],
            response_time=int(lrequest.response_time.timestamp()) if lrequest.response_time else None,
        )

