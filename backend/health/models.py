from django.db import models
from django.conf import settings

class HealthMetric(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )
    weight = models.FloatField()
    height = models.FloatField()
    bmi = models.FloatField(blank=True, null=True)
    heart_rate = models.IntegerField(blank=True, null=True)
    date = models.DateField()

    def save(self, *args, **kwargs):
        if self.height > 0:
            self.bmi = round(self.weight / ((self.height / 100) ** 2), 2)
        super().save(*args, **kwargs)

class Goal(models.Model):
    target_value = models.IntegerField()
    current_value = models.IntegerField(default=0)

    def progress_percentage(self):
        return (self.current_value / self.target_value) * 100
