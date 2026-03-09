from contextlib import asynccontextmanager

from .database import Database
from ..migrations.tags_seeding import seed_tags


@asynccontextmanager
async def lifespan(_):
    try:
        await Database.init()
        await seed_tags()
        yield
    finally:
        await Database.close()
