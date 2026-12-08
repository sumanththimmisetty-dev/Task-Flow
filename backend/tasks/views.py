from rest_framework import status, viewsets
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from accounts.models import User
from accounts.permissions import IsAdminOrManager
from tasks.models import Task
from tasks.serializers import TaskSerializer


class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer

    def get_queryset(self):
        user = self.request.user

        queryset = Task.objects.select_related(
            "project",
            "assigned_to",
            "created_by",
        )

        # Admin can view all tasks.
        if user.is_superuser or user.role == User.Role.ADMIN:
            return queryset

        # Manager can view tasks in projects they manage.
        if user.role == User.Role.MANAGER:
            return queryset.filter(project__manager=user)

        # Member can view tasks in projects they belong to.
        if user.role == User.Role.MEMBER:
            return queryset.filter(
                project__members=user
            ).distinct()

        return queryset.none()

    def get_permissions(self):
        if self.action in ["create", "destroy"]:
            return [IsAdminOrManager()]

        return [IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    def update(self, request, *args, **kwargs):
        user = request.user

        # Members cannot use PUT to replace task details.
        if (
            request.method == "PUT"
            and not user.is_superuser
            and user.role not in [User.Role.ADMIN, User.Role.MANAGER]
        ):
            raise PermissionDenied(
                "Members cannot replace task details."
            )

        return super().update(request, *args, **kwargs)

    def partial_update(self, request, *args, **kwargs):
        user = request.user
        task = self.get_object()

        # Members can update only their own assigned task status.
        if (
            not user.is_superuser
            and user.role == User.Role.MEMBER
        ):
            if task.assigned_to_id != user.id:
                raise PermissionDenied(
                    "You can only update tasks assigned to you."
                )

            if set(request.data.keys()) != {"status"}:
                raise PermissionDenied(
                    "Members can only update the task status."
                )

        return super().partial_update(request, *args, **kwargs)