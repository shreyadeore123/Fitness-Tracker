from rest_framework import serializers
from .models import Goal, HealthMetric

class HealthMetricSerializer(serializers.ModelSerializer):
    weight = serializers.FloatField(min_value=2, max_value=500)
    height = serializers.FloatField(min_value=50, max_value=280)  # cm
    heart_rate = serializers.IntegerField(min_value=20, max_value=250, required=False, allow_null=True)

    class Meta:
        model = HealthMetric
        fields = "__all__"
        read_only_fields = ["user", "bmi"]

class GoalSerializer(serializers.ModelSerializer):
    progress = serializers.SerializerMethodField()

    class Meta:
        model = Goal
        fields = "__all__"

    def get_progress(self, obj):
        return round(obj.progress_percentage(), 2)

