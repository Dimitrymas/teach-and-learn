from typing import List, Optional, Tuple

import strawberry

from .tag import TagType
from ...models.tag import Tag
from ...models.user import User
from ...utils.user import calculate_age


@strawberry.type(description="User type")
class UserType:
    """Тип пользователя для GraphQL."""

    id: str
    email: Optional[str]
    first_name: str
    last_name: str
    age: int
    description: str
    tags: List[TagType]
    location: Optional[Tuple[float, float]]
    contact_info: str
    likes: List[str]

    @staticmethod
    def from_orm(user: User, tags: List[Tag]) -> 'UserType':
        return UserType(
            id=str(user.id),
            email=user.email,
            first_name=user.first_name,
            last_name=user.last_name,
            age=calculate_age(user.birthday_date),
            description=user.description,
            tags=[TagType.from_orm(tag) for tag in tags],
            location=user.location.coordinates if user.location else None,
            contact_info=user.contact_info,
            likes=list(map(str, tags))
        )

    def delete_private_fields(self):
        self.email = None
        self.location = None
        return self
