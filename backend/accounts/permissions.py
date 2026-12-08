
from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):
    """Allow access only to Admin users."""

    message = "Only Admin users can perform this action."

    def has_permission(self, request, view):
        user = request.user

        return (
            user
            and user.is_authenticated
            and (user.is_superuser or user.role == "ADMIN")
        )


class IsManager(BasePermission):
    """Allow access only to Manager users."""

    message = "Only Manager users can perform this action."

    def has_permission(self, request, view):
        user = request.user

        return (
            user
            and user.is_authenticated
            and not user.is_superuser
            and user.role == "MANAGER"
        )


class IsAdminOrManager(BasePermission):
    """Allow access to Admin and Manager users."""

    message = "Only Admin or Manager users can perform this action."

    def has_permission(self, request, view):
        user = request.user

        return (
            user
            and user.is_authenticated
            and (
                user.is_superuser
                or user.role in ["ADMIN", "MANAGER"]
            )
        )


class IsMember(BasePermission):
    """Allow access only to Member users."""

    message = "Only Member users can perform this action."

    def has_permission(self, request, view):
        user = request.user

        return (
            user
            and user.is_authenticated
            and not user.is_superuser
            and user.role == "MEMBER"
        )
