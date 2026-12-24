from django.utils import timezone
from rest_framework import serializers
from .models import DailyActivity

class DailyActivitySerializer(serializers.ModelSerializer):
    steps = serializers.IntegerField(min_value=0)
    calories_burned = serializers.IntegerField(min_value=0)

    def validate_date(self, value):
        if value > timezone.localdate():
            raise serializers.ValidationError("Date cannot be in the future.")
        return value

    class Meta:
        model = DailyActivity
        fields = "__all__"
        read_only_fields = ["user"]
