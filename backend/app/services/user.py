from beanie import PydanticObjectId

from .tag import TagService
from ..extensions.geo import GeoObject
from ..graphql.inputs.user import UserRegister, UserUpdate
from ..graphql.types import ResultType
from ..graphql.types.user import UserType
from ..models.user import User
from ..repositories.user import UserRepository
from ..utils.auth import AuthUtils
from ..utils.user import calculate_birthday
from ..validation.object_id import validate_object_id, validate_object_ids


class UserService:
    @staticmethod
    async def register(user: UserRegister) -> ResultType[str]:
        if await UserRepository.get_by_email(str(user.email)):
            return ResultType.fail().with_error("This email is already in use.")

        if not await TagService.check_ids_exist(validate_object_ids(user.tag_ids, "Tag IDs")):
            return ResultType.fail().with_error("Some of the tags do not exist or are repeated.")

        user_model = User(
            email=str(user.email),
            password=AuthUtils.hash_password(user.password),
            first_name=user.first_name,
            last_name=user.last_name,
            birthday_date=calculate_birthday(user.age),
            description=user.description,
            tag_ids=validate_object_ids(user.tag_ids, "Tag IDs"),
            location=GeoObject(coordinates=user.location) if user.location else None,
            contact_info=user.contact_info,
            likes=[]
        )

        user_created = await UserRepository.create(user_model)

        return ResultType.ok().with_data(AuthUtils.create_token(user_created.id))

    @staticmethod
    async def login(email: str, password: str) -> ResultType[str]:
        """Authenticates user by their email and password."""
        user = await UserRepository.get_by_email(email)
        if not user:
            return ResultType.fail().with_error("Incorrect login or password.")
        if not AuthUtils.verify_password(password, user.password):
            return ResultType.fail().with_error("Incorrect login or password.")
        return ResultType.ok().with_data(AuthUtils.create_token(user.id))

    @staticmethod
    async def get(user_id: PydanticObjectId, self: bool) -> ResultType[UserType]:
        user = await UserRepository.get(user_id)
        if not user:
            return ResultType.fail().with_error("User not found")
        tags = await TagService.get_many(user.tag_ids)
        user_type = UserType.from_orm(user, tags)
        if not self:
            user_type.delete_private_fields()
        return ResultType.ok().with_data(user_type)

    @staticmethod
    async def update(user_id: PydanticObjectId, usernew: UserUpdate) -> ResultType[None]:
        existing_user = await UserRepository.get(validate_object_id(usernew.id, "User ID"))
        if not existing_user:
            return ResultType.fail().with_error("User not found")
        if existing_user.id != user_id:
            return ResultType.fail().with_error("You are not the creator of this account")
        if not await TagService.check_ids_exist(validate_object_ids(usernew.tag_ids, "Skills tag IDs")):
            return ResultType.fail().with_error("Some of the tags do not exist or are repeated.")

        user_model = User(
            first_name=usernew.first_name,
            last_name=usernew.last_name,
            description=usernew.description,
            contact_info=usernew.contact_info,
            tag_ids=validate_object_ids(usernew.tag_ids, "Tag IDs"),
            location=GeoObject(coordinates=usernew.location) if usernew.location else None,
            password=AuthUtils.hash_password(existing_user.password),
            birthday_date=existing_user.birthday_date,
            email=str(existing_user.email),
            likes=existing_user.likes
        )

        await UserRepository.update(existing_user, user_model)
        return ResultType.ok().with_message("User updated successfully")

    @staticmethod
    async def toggle_user_like(user_id: str, current_user_id: PydanticObjectId) -> ResultType[None]:
        profile: User = await UserRepository.get(validate_object_id(user_id, "User ID who is being liked"))
        if not profile:
            return ResultType.fail().with_error("User not found")
        if current_user_id in profile.likes:  # удаляем лайк, если он уже есть
            updated_likes = [like for like in profile.likes if like != current_user_id]  # циклом берем все лайки кроме user_id
            action = "removed"
        else:
            updated_likes = profile.likes + [current_user_id]
            action = "added"

        profile_model = User(
            email=profile.email,
            password=profile.password,
            first_name=profile.first_name,
            last_name=profile.last_name,
            birthday_date=profile.birthday_date,
            description=profile.description,
            tag_ids=profile.tag_ids,
            location=profile.location,
            contact_info=profile.contact_info,
            likes=updated_likes,
        )
        await UserRepository.update(profile, profile_model)
        return ResultType.ok().with_message(f"Like {action} successfully")
