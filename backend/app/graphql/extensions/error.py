from graphql import GraphQLError
from pydantic import ValidationError
from strawberry.extensions import SchemaExtension


class MaskErrors(SchemaExtension):
    def on_request_end(self):
        result = self.execution_context.result
        if result.errors:
            processed_errors = []
            for error in result.errors:
                if isinstance(error.original_error, ValidationError):
                    errors = error.original_error.errors()
                    message = " ".join([f"{v_error['loc'][0]}: {v_error['msg']}." for v_error in errors])
                    processed_errors.append(
                        GraphQLError(
                            message=message,
                            nodes=error.nodes,
                            source=error.source,
                            positions=error.positions,
                            path=error.path,
                            original_error=None,
                            extensions={"code": 400}
                        )
                    )
                elif isinstance(error.original_error, GraphQLError):
                    processed_errors.append(error.original_error)
                elif isinstance(error, GraphQLError):
                    processed_errors.append(error)
                else:
                    processed_errors.append(
                        GraphQLError(
                            message="Unexpected error.",
                            nodes=error.nodes,
                            source=error.source,
                            positions=error.positions,
                            path=error.path,
                            original_error=None
                        )
                    )

            result.errors = processed_errors
