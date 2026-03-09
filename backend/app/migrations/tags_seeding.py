import json
import os

from ..models.tag import Tag


async def seed_tags():
    if await Tag.count():
        return
    current_file_path = os.path.abspath(__file__)
    current_dir = os.path.dirname(current_file_path)
    file_path = os.path.join(current_dir, "static/tags.json")
    with open(file_path, "r", encoding="utf-8") as f:
        tags = json.load(f)
    await Tag.insert_many([
        Tag(name=name) for name in tags
    ])
