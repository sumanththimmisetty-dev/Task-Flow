
from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

from projects.models import Project, ProjectMember
from tasks.models import Task

User = get_user_model()


class TaskPermissionTests(APITestCase):

    def setUp(self):
        # Create users
        self.admin = User.objects.create_superuser(
            username="testadmin",
            email="admin@test.com",
            password="TestAdmin123!"
        )

        self.manager = User.objects.create_user(
            username="testmanager",
            email="manager@test.com",
            password="TestManager123!",
            role="MANAGER"
        )

        self.member = User.objects.create_user(
            username="testmember",
            email="member@test.com",
            password="TestMember123!",
            role="MEMBER"
        )

        # Create project
        self.project = Project.objects.create(
            name="Test Project",
            description="Project for automated testing",
            manager=self.manager
        )

        # Add member to project
        ProjectMember.objects.create(
            project=self.project,
            user=self.member,
            added_by=self.manager
        )

        # Create task assigned to member
        self.task = Task.objects.create(
            project=self.project,
            title="Test Task",
            description="Testing task permissions",
            assigned_to=self.member,
            created_by=self.manager,
            status="TODO",
            priority="HIGH"
        )

        self.task_url = f"/api/tasks/{self.task.id}/"

    def test_member_can_update_assigned_task_status(self):
        self.client.force_authenticate(user=self.member)

        response = self.client.patch(
            self.task_url,
            {"status": "IN_PROGRESS"},
            format="json"
        )

        self.assertEqual(response.status_code, 200)

        self.task.refresh_from_db()
        self.assertEqual(self.task.status, "IN_PROGRESS")

    def test_member_cannot_update_task_priority(self):
        self.client.force_authenticate(user=self.member)

        response = self.client.patch(
            self.task_url,
            {"priority": "LOW"},
            format="json"
        )

        self.assertEqual(response.status_code, 403)

    def test_member_cannot_delete_task(self):
        self.client.force_authenticate(user=self.member)

        response = self.client.delete(self.task_url)

        self.assertEqual(response.status_code, 403)
        self.assertTrue(Task.objects.filter(id=self.task.id).exists())

    def test_manager_can_update_task(self):
        self.client.force_authenticate(user=self.manager)

        response = self.client.patch(
            self.task_url,
            {"status": "COMPLETED"},
            format="json"
        )

        self.assertEqual(response.status_code, 200)

    def test_admin_can_view_tasks(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.get("/api/tasks/")

        self.assertEqual(response.status_code, 200)
