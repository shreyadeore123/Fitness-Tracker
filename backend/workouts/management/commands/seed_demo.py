from datetime import timedelta
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.utils import timezone
from activities.models import DailyActivity
from goals.models import Goal
from health.models import HealthMetric
from workouts.models import Workout


class Command(BaseCommand):
    help = "Create (or reset) the demo user with sample data"

    def handle(self, *args, **options):
        User = get_user_model()
        User.objects.filter(username="demo").delete()
        user = User.objects.create_user("demo", "demo@example.com", "Demo@12345")
        today = timezone.localdate()
        for i in range(7):
            day = today - timedelta(days=i)
            DailyActivity.objects.create(user=user, date=day, steps=5000 + i * 600, calories_burned=200 + i * 20)
            if i % 2 == 0:
                Workout.objects.create(user=user, date=day, workout_type="Run", duration=30, calories_burned=250)
            HealthMetric.objects.create(user=user, date=day, weight=60 + i * 0.1, height=165, heart_rate=72)
        for kind, target in (("steps", 60000), ("workouts", 5)):
            Goal.objects.create(user=user, goal_type=kind, target_value=target,
                                start_date=today - timedelta(days=6), end_date=today)
        self.stdout.write("Demo user ready: demo / Demo@12345")
