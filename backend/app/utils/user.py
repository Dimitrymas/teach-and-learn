from datetime import datetime, timedelta


def calculate_birthday(age: int) -> datetime:
    current_date = datetime.now()
    birthdate = current_date - timedelta(days=age * 365)
    return birthdate


def calculate_age(birthday: datetime) -> int:
    current_date = datetime.now()
    age = (current_date - birthday).days // 365
    return age
