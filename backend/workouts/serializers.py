from django.utils import timezone
from rest_framework import serializers
from .models import Workout

class WorkoutSerializer(serializers.ModelSerializer):
    duration = serializers.IntegerField(min_value=1)
    calories_burned = serializers.IntegerField(min_value=0)

    def validate_date(self, value):
        if value > timezone.localdate():
            raise serializers.ValidationError("Date cannot be in the future.")
        return value

    class Meta:
        model = Workout
        fields = '__all__'
        read_only_fields = ['user']
