from typing import Optional, List

from beanie import PydanticObjectId

from ..extensions.geo import GeoObject
from ..models.lrequest import LRequest


class LRequestRepository:
    @staticmethod
    async def create(lrequest: LRequest) -> LRequest:
        """Creates new lrequest and saves it in DB"""
        return await LRequest.insert(lrequest)

    @staticmethod
    async def get(lrequest_id: PydanticObjectId) -> Optional[LRequest]:
        return await LRequest.get(lrequest_id)

    @staticmethod
    async def get_by_creator_id(creator_id: PydanticObjectId) -> Optional[List[LRequest]]:
        return await LRequest.find(LRequest.creator_id == creator_id).to_list()

    @staticmethod
    async def get_by_responder_id(responder_id: PydanticObjectId) -> Optional[List[LRequest]]:
        return await LRequest.find(LRequest.responder_id == responder_id).to_list()

    @staticmethod
    async def update(old_lrequest: LRequest, new_lrequest: LRequest) -> LRequest:
        return await old_lrequest.update({"$set": new_lrequest.model_dump()})

    @staticmethod
    async def delete(lrequest_id: PydanticObjectId, user_id: PydanticObjectId) -> bool:
        r = await LRequest.find({"_id": lrequest_id, "creator_id": user_id}).delete()
        return r.deleted_count > 0

    @staticmethod
    async def search(
            search_tags: List[PydanticObjectId],
            online: bool,
            searcher_location: GeoObject,
            searcher_tag_ids: List[PydanticObjectId],
            offset: int,
            limit: int
    ) -> List[LRequest]:
        pipeline = [
            {
                "$match": {
                    "online": online,
                    "responder_id": None,
                    "learn_tag_ids": {"$in": searcher_tag_ids}
                }
            },
            # Шаг 2: Присоединяем информацию о создателе заявки
            {
                "$lookup": {
                    "from": "User",  # Коллекция пользователей
                    "localField": "creator_id",  # Поле для связи в коллекции LRequest
                    "foreignField": "_id",  # Поле для связи в коллекции User
                    "as": "creator"  # Добавляем данные о пользователе в поле creator
                }
            },
            # Шаг 3: Разворачиваем массив creators, чтобы иметь доступ к полям пользователя
            {
                "$unwind": "$creator"
            },
            # Шаг 4: Фильтруем заявки, у которых хотя бы один тег создателя совпадает с search_tags (теги для поиска)
            {
                "$match": {
                    "creator.tag_ids": {"$in": search_tags}
                }
            },
            # Шаг 5: Вычисляем количество совпадений тегов
            {
                "$addFields": {
                    "matching_tags_count": {
                        "$add": [
                            {
                                "$size": {
                                    "$setIntersection": ["$learn_tag_ids", searcher_tag_ids]
                                }
                            },
                            {
                                "$size": {
                                    "$setIntersection": ["$creator.tag_ids", search_tags]
                                }
                            }
                        ]
                    }
                }
            },
            # Шаг 6: Сортируем по количеству совпадений
            {
                "$sort": {
                    "matching_tags_count": -1  # По убыванию
                }
            },
            {
                "$group": {
                    "_id": {
                        "description": "$description",
                        "online": "$online",
                        "location": "$location",
                        "learn_tag_ids": "$learn_tag_ids",
                        "creator_id": "$creator_id",
                        "responder_id": "$responder_id",
                        "response_time": "$response_time",
                        # Добавьте другие поля, по которым хотите удалить дубликаты
                    },
                    # Сохраняем значение "_id" из первого документа в группе
                    "unique_doc_id": {"$first": "$_id"},
                    "matching_tags_count": {"$first": "$matching_tags_count"}
                }
            },
            # Восстанавливаем структуру документа
            {
                "$project": {
                    "_id": "$unique_doc_id",
                    "description": "$_id.description",
                    "online": "$_id.online",
                    "location": "$_id.location",
                    "learn_tag_ids": "$_id.learn_tag_ids",
                    "creator_id": "$_id.creator_id",
                    "responder_id": "$_id.responder_id",
                    "response_time": "$_id.response_time",
                    "matching_tags_count": 1
                }
            },
            # Сортируем снова по "matching_tags_count" после группировки
            {
                "$sort": {
                    "matching_tags_count": -1
                }
            },
        ]

        if not online:
            pipeline.insert(0, {
                "$geoNear": {
                    "near": searcher_location.model_dump(),
                    "distanceField": "distance",
                    "maxDistance": 100 * 1000,  # Радиус 100 км в метрах
                    "spherical": True
                }
            })

        # Выполняем агрегацию с pipeline
        data = await LRequest.aggregate(pipeline).to_list()
        return [LRequest.model_validate(lrequest) for lrequest in data]
