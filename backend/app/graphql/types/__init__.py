from typing import Generic, Optional, TypeVar

import strawberry

T = TypeVar("T")  # Обобщенный тип для данных


@strawberry.type(description="Result type")
class ResultType(Generic[T]):
    """Обертка для ответа от сервера."""

    result: bool = False
    message: Optional[str] = None
    error: Optional[str] = None
    data: Optional[T] = None

    @staticmethod
    def ok() -> "ResultType[T]":
        """Создает успешный ответ."""

        return ResultType(result=True)

    @staticmethod
    def fail() -> "ResultType[T]":
        """Создает неуспешный ответ."""

        return ResultType(result=False)

    def with_message(self, message: str) -> "ResultType[T]":
        """Добавляет сообщение к ответу."""

        self.message = message
        return self

    def with_error(self, error: str) -> "ResultType[T]":
        """Добавляет ошибку к ответу."""

        self.error = error
        return self

    def with_data(self, data: T) -> "ResultType[T]":
        """Добавляет данные к ответу."""

        self.data = data
        return self
