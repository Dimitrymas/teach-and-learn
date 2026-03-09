from typing import Generic, Type, TypeVar

from pydantic import BaseModel

P = TypeVar('P', bound=BaseModel)


class BaseInput(Generic[P]):
    pydantic_model: Type[P]  # Указываем, что это обычный тип, а не ClassVar

    def to_pydantic(self) -> P:
        # Создаем и возвращаем новый экземпляр Pydantic модели
        return self.pydantic_model(**{field: getattr(self, field) for field in self.__annotations__})
