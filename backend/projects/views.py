from django.shortcuts import get_object_or_404

from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from accounts.models import User
from accounts.permissions import IsAdminOrManager
from projects.models import Project, ProjectMember
from projects.serializers import (
    ProjectSerializer,
    ProjectMemberSerializer,
    AddProjectMemberSerializer,
)


class ProjectViewSet(viewsets.ModelViewSet):
    serializer_class = ProjectSerializer

    def get_queryset(self):
        user = self.request.user

        if user.is_superuser or user.role == User.Role.ADMIN:
            return Project.objects.all()

        if user.role == User.Role.MANAGER:
            return Project.objects.filter(manager=user)

        if user.role == User.Role.MEMBER:
            return Project.objects.filter(members=user).distinct()

        return Project.objects.none()

    def get_permissions(self):
        if self.action in [
            "create",
            "update",
            "partial_update",
            "destroy",
            "add_member",
            "remove_member",
        ]:
            return [IsAdminOrManager()]

        return [IsAuthenticated()]

    def perform_create(self, serializer):
        user = self.request.user

        if user.role == User.Role.MANAGER and not user.is_superuser:
            serializer.save(manager=user)
        else:
            serializer.save()

    @action(
        detail=True,
        methods=["post"],
        url_path="members",
    )
    def add_member(self, request, pk=None):
        project = self.get_object()

        serializer = AddProjectMemberSerializer(
            data=request.data
        )
        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data["user"]

        if ProjectMember.objects.filter(
            project=project,
            user=user,
        ).exists():
            return Response(
                {"detail": "This user is already a project member."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        membership = ProjectMember.objects.create(
            project=project,
            user=user,
            added_by=request.user,
        )

        response_serializer = ProjectMemberSerializer(
            membership
        )

        return Response(
            response_serializer.data,
            status=status.HTTP_201_CREATED,
        )

    @action(
        detail=True,
        methods=["delete"],
        url_path=r"members/(?P<user_id>[^/.]+)",
    )
    def remove_member(self, request, pk=None, user_id=None):
        project = self.get_object()

        membership = get_object_or_404(
            ProjectMember,
            project=project,
            user_id=user_id,
        )

        membership.delete()

        return Response(
            {"detail": "Project member removed successfully."},
            status=status.HTTP_200_OK,
        )