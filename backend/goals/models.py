from django.db import models
from django.conf import settings

class Goal(models.Model):
    GOAL_TYPE_CHOICES = [
        ('steps', 'Steps'),
        ('calories', 'Calories'),
        ('duration', 'Workout Duration'),
        ('workouts', 'Workout Count'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )
    goal_type = models.CharField(max_length=20, choices=GOAL_TYPE_CHOICES)
    target_value = models.PositiveIntegerField()
    start_date = models.DateField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} - {self.goal_type}"
