from fastapi.exceptions import HTTPException
from typing import Optional, List

from beanie import PydanticObjectId
from bson.errors import InvalidId
from graphql import GraphQLError


def validate_object_id(_id: str, name: str, strict=True) -> Optional[PydanticObjectId]:
    try:
        if not _id and not strict:
            return None
        return PydanticObjectId(_id)
    except InvalidId as e:  # указываем конкретное исключение
        raise GraphQLError(
            message=f"{name} is not valid",
            nodes=None,
            source=None,
            positions=None,
            path=None,
            original_error=e,
            extensions={"code": 400}
        )


def validate_object_ids(ids: List[str], name: str, strict=True) -> Optional[List[PydanticObjectId]]:

    if not ids and not strict:
        return None

    validated_ids = []
    for _id in ids:
        try:
            validated_ids.append(PydanticObjectId(_id))
        except InvalidId as e:
            raise GraphQLError(
                message=f"{name} contains an invalid ID: {_id}",
                nodes=None,
                source=None,
                positions=None,
                path=None,
                original_error=e,
                extensions={"code": 400}
            )
    return list(set(validated_ids))

def validate_object_id_rest(_id: str) -> PydanticObjectId:
    try:
        return PydanticObjectId(_id)
    except InvalidId:
        raise HTTPException(status_code=404)
