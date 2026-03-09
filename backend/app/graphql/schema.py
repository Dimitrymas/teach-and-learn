import strawberry

from .extensions.error import MaskErrors
from .mutations.lrequest import LRequestMutation
from .mutations.user import UserMutation
from .queries.lrequest import LRequestQuery
from .queries.tag import TagQuery
from .queries.user import UserQuery


@strawberry.type
class Query(UserQuery, TagQuery, LRequestQuery):
    pass


@strawberry.type
class Mutation(UserMutation, LRequestMutation):
    pass


schema = strawberry.Schema(query=Query, mutation=Mutation,
                           extensions=[MaskErrors])
