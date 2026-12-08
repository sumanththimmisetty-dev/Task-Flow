from rest_framework import serializers

from accounts.models import User
from projects.models import ProjectMember
from tasks.models import Task


class TaskSerializer(serializers.ModelSerializer):

    assigned_to_username = serializers.CharField(
        source="assigned_to.username",
        read_only=True,
    )

    created_by_username = serializers.CharField(
        source="created_by.username",
        read_only=True,
    )

    project_name = serializers.CharField(
        source="project.name",
        read_only=True,
    )

    class Meta:
        model = Task
        fields = [
            "id",
            "project",
            "project_name",
            "title",
            "description",
            "assigned_to",
            "assigned_to_username",
            "created_by",
            "created_by_username",
            "status",
            "priority",
            "due_date",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_by",
            "created_by_username",
            "assigned_to_username",
            "project_name",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):
        request = self.context.get("request")

        project = attrs.get(
            "project",
            getattr(self.instance, "project", None),
        )

        assigned_to = attrs.get(
            "assigned_to",
            getattr(self.instance, "assigned_to", None),
        )

        if project and request:
            user = request.user

            # Managers can only create or modify tasks
            # inside projects they manage.
            if (
                user.role == User.Role.MANAGER
                and not user.is_superuser
                and project.manager_id != user.id
            ):
                raise serializers.ValidationError({
                    "project": "You can only manage tasks in your own projects."
                })

        if project and assigned_to:

            if assigned_to.role != User.Role.MEMBER:
                raise serializers.ValidationError({
                    "assigned_to": "Tasks can only be assigned to Members."
                })

            is_member = ProjectMember.objects.filter(
                project=project,
                user=assigned_to,
            ).exists()

            if not is_member:
                raise serializers.ValidationError({
                    "assigned_to": (
                        "This user is not a member of the selected project."
                    )
                })

        return attrs