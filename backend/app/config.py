import os
from pathlib import Path

# Загружаем переменные окружения из .env

try:
    from dotenv import load_dotenv

    env_path = Path('.') / '.env'
    load_dotenv(dotenv_path=env_path)
except ModuleNotFoundError:
    print("Starting without .env")


class Config:
    """
    Конфигурация приложения, загружаемая из переменных окружения.
    Атрибуты доступны напрямую без создания экземпляра класса.
    """
    # Настройки базы данных
    DATABASE_USERNAME = os.getenv("DATABASE_USERNAME")
    DATABASE_PASSWORD = os.getenv("DATABASE_PASSWORD")
    DATABASE_HOST = os.getenv("DATABASE_HOST")
    DATABASE_PORT = os.getenv("DATABASE_PORT")
    DATABASE_NAME = os.getenv("DATABASE_NAME")
    DATABASE_URL = f"mongodb://{DATABASE_USERNAME}:{DATABASE_PASSWORD}@{DATABASE_HOST}:{DATABASE_PORT}/{DATABASE_NAME}?authSource=admin"

    # Настройки приложения
    APP_SECRET_KEY = os.getenv("APP_SECRET_KEY")
