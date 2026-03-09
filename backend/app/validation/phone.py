import phonenumbers
from graphql import GraphQLError


def validate_phone(value):
    try:
        parsed = phonenumbers.parse(value)
        if not phonenumbers.is_valid_number(parsed):
            raise GraphQLError(
                message=f"Phone number is not valid",
                 nodes=None,
                source=None,
                positions=None,
                path=None,
                original_error=None,
                extensions={"code": 400}
            )
        return phonenumbers.format_number(parsed, phonenumbers.PhoneNumberFormat.E164)
    except phonenumbers.NumberParseException as e:
        raise GraphQLError(
            message=f"Phone number is not valid",
            nodes=None,
            source=None,
            positions=None,
            path=None,
            original_error=e,
            extensions={"code": 400}
        )
