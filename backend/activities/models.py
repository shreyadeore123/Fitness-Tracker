from django.db import models
from django.conf import settings
from django.utils import timezone

User = settings.AUTH_USER_MODEL


class DailyActivity(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    steps = models.IntegerField()
    calories_burned = models.IntegerField()
    date = models.DateField(default=timezone.localdate)

    def __str__(self):
        return f"{self.user} - {self.date}"
