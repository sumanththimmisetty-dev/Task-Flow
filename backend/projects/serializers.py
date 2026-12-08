from rest_framework import serializers

from accounts.models import User
from projects.models import Project, ProjectMember


class ProjectMemberSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        source="user.username",
        read_only=True,
    )

    email = serializers.EmailField(
        source="user.email",
        read_only=True,
    )

    class Meta:
        model = ProjectMember
        fields = [
            "id",
            "user",
            "username",
            "email",
            "added_by",
            "joined_at",
        ]
        read_only_fields = [
            "id",
            "username",
            "email",
            "added_by",
            "joined_at",
        ]


class ProjectSerializer(serializers.ModelSerializer):
    manager = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.filter(role=User.Role.MANAGER),
        required=False,
    )

    manager_username = serializers.CharField(
        source="manager.username",
        read_only=True,
    )

    members = ProjectMemberSerializer(
        source="project_members",
        many=True,
        read_only=True,
    )

    class Meta:
        model = Project
        fields = [
            "id",
            "name",
            "description",
            "manager",
            "manager_username",
            "members",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "manager_username",
            "members",
            "created_at",
            "updated_at",
        ]

    def get_fields(self):
        fields = super().get_fields()

        request = self.context.get("request")

        if request and not (
            request.user.is_superuser
            or request.user.role == User.Role.ADMIN
        ):
            fields["manager"].read_only = True

        return fields

    def validate(self, attrs):
        request = self.context.get("request")

        if (
            request
            and request.user.is_authenticated
            and (
                request.user.is_superuser
                or request.user.role == User.Role.ADMIN
            )
            and self.instance is None
            and not attrs.get("manager")
        ):
            raise serializers.ValidationError({
                "manager": "Admin must select a project manager."
            })

        return attrs
    
class AddProjectMemberSerializer(serializers.Serializer):
    user = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.filter(
            role=User.Role.MEMBER,
            is_active=True,
        )
    )