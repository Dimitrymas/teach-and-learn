from typing import List, Optional, Tuple

from pydantic import BaseModel, constr, Field
from strawberry.experimental.pydantic import input

from ...graphql.inputs import BaseInput


# Определяем Pydantic модель
class LRequestCreate(BaseModel):
    description: constr(min_length=1, max_length=500)
    online: bool
    location: Optional[Tuple[float, float]] = Field(default=None)
    learn_tag_ids: List[str] = Field(min_length=1)


@input(model=LRequestCreate, all_fields=True)
class LRequestCreateInput(BaseInput[LRequestCreate]):
    """Входные данные для создания LRequest."""
    pydantic_model = LRequestCreate


class LRequestUpdate(BaseModel and LRequestCreate):
    id: str



@input(model=LRequestUpdate, all_fields=True)
class LRequestUpdateInput(BaseInput[LRequestUpdate]):
    """Входные данные для изменения LRequest."""
    pydantic_model = LRequestUpdate
