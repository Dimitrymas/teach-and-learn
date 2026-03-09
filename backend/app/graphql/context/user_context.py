from beanie import PydanticObjectId
from pydantic import BaseModel


class UserContext(BaseModel):
    """Information about the user from authorization token"""

    user_id: PydanticObjectId
