import strawberry


@strawberry.type(description="Tag type")
class TagType:
    """Тип тега для GraphQL."""

    id: str
    name: str

    @staticmethod
    def from_orm(tag):
        return TagType(
            id=str(tag.id),
            name=tag.name,
        )
