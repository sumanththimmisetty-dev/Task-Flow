from django.db import migrations

def create_demo_user(apps, schema_editor):
    User = apps.get_model('accounts', 'User')
    
    # Create demo manager user
    if not User.objects.filter(username='demo').exists():
        User.objects.create_user(
            username='demo',
            email='demo@taskflow.com',
            password='demo123',
            role=User.Role.MANAGER,
        )
        print("Demo user created!")
    
    # Create admin user (optional)
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser(
            username='admin',
            email='admin@taskflow.com',
            password='admin123',
        )
        print("Admin user created!")

class Migration(migrations.Migration):
    dependencies = [
        ('accounts', '0001_initial'),  # Your latest accounts migration
    ]

    operations = [
        migrations.RunPython(create_demo_user),
    ]