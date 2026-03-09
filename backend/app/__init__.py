from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from strawberry.fastapi import GraphQLRouter

from .graphql.context.getter import context_getter
from .graphql.middlewares.auth import AuthMiddleware
from .graphql.schema import schema
from .utils.lifespan import lifespan
from .utils.logger import setup_logger

setup_logger()

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,  # type: ignore
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(AuthMiddleware)  # type: ignore

# Создаем экземпляр GraphQL приложения с нашей схемой
graphql_app = GraphQLRouter(schema=schema, context_getter=context_getter)

# Добавляем GraphQL роут
app.include_router(graphql_app, prefix="/graphql")
