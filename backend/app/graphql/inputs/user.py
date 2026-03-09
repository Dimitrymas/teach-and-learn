from typing import List, Optional, Tuple

from pydantic import BaseModel, constr, EmailStr, Field
from strawberry.experimental.pydantic import input

from ...graphql.inputs import BaseInput


class UserRegister(BaseModel):
    email: EmailStr
    password: constr(min_length=1, max_length=60)
    first_name: constr(min_length=1, max_length=50)
    last_name: constr(min_length=1, max_length=50)
    age: int = Field(gt=6, le=100)
    location: Optional[Tuple[float, float]] = Field(default=None)
    contact_info: constr(min_length=1, max_length=200)
    description: constr(min_length=20, max_length=1000)
    tag_ids: List[str] = Field(min_length=2)


@input(model=UserRegister, all_fields=True)
class UserRegisterInput(BaseInput[UserRegister]):
    """Входные данные для создания пользователя."""
    pydantic_model = UserRegister

class UserUpdate(BaseModel):
    id: str
    first_name: constr(min_length=1, max_length=50)
    last_name: constr(min_length=1, max_length=50)
    location: Optional[Tuple[float, float]] = Field(default=None)
    contact_info: constr(min_length=1, max_length=200)
    description: constr(min_length=20, max_length=1000)
    tag_ids: List[str] = Field(min_length=2)


@input(model=UserUpdate, all_fields=True)
class UserUpdateInput(BaseInput[UserUpdate]):
    """Входные данные для изменения User."""
    pydantic_model = UserUpdate