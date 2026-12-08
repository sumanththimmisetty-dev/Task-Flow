from django.contrib import admin

from projects.models import Project, ProjectMember


class ProjectMemberInline(admin.TabularInline):
    model = ProjectMember
    extra = 1


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "manager",
        "created_at",
        "updated_at",
    )

    search_fields = (
        "name",
        "manager__username",
    )

    list_filter = ("created_at",)

    inlines = [ProjectMemberInline]


@admin.register(ProjectMember)
class ProjectMemberAdmin(admin.ModelAdmin):
    list_display = (
        "project",
        "user",
        "added_by",
        "joined_at",
    )

    search_fields = (
        "project__name",
        "user__username",
    )