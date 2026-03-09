from beanie import init_beanie
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import ServerSelectionTimeoutError

from ..config import Config
from ..models.tag import Tag
from ..models.user import User
from ..models.lrequest import LRequest


class Database:
    """
    Класс для подключения к MongoDB и инициализации Beanie ODM.
    """
    _client: AsyncIOMotorClient | None = None

    @classmethod
    async def init(cls):
        """
        Инициализирует подключение к MongoDB и Beanie с указанными моделями.
        """
        if cls._client is None:
            cls._client = AsyncIOMotorClient(Config.DATABASE_URL)
            await init_beanie(database=cls._client.get_default_database(),
                              document_models=[User, Tag, LRequest])
            try:
                await cls._client.get_default_database().command("ping")
            except ServerSelectionTimeoutError:
                print("MongoDB is not available")
                raise
            except Exception as e:
                print(e)
                raise

    @classmethod
    async def close(cls):
        """
        Закрывает подключение к MongoDB.
        """
        if cls._client is not None:
            cls._client.close()
            cls._client = None
