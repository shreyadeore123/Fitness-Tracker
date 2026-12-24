from rest_framework import serializers
from django.db.models import Sum
from .models import Goal

class GoalSerializer(serializers.ModelSerializer):
    progress = serializers.SerializerMethodField()
    status = serializers.SerializerMethodField()

    class Meta:
        model = Goal
        fields = '__all__'
        read_only_fields = ['user']

    def validate(self, attrs):
        def value(name):
            return attrs.get(name, getattr(self.instance, name, None))
        if value("target_value") < 1:
            raise serializers.ValidationError({"target_value": "Must be at least 1."})
        if value("end_date") < value("start_date"):
            raise serializers.ValidationError({"end_date": "Cannot be before start date."})
        return attrs

    def get_progress(self, obj):
        from workouts.models import Workout
        from activities.models import DailyActivity

        if obj.goal_type == 'steps':
            total = DailyActivity.objects.filter(
                user=obj.user,
                date__range=[obj.start_date, obj.end_date]
            ).aggregate(Sum('steps'))['steps__sum'] or 0

        elif obj.goal_type == 'calories':
            total = Workout.objects.filter(
                user=obj.user,
                date__range=[obj.start_date, obj.end_date]
            ).aggregate(Sum('calories_burned'))['calories_burned__sum'] or 0

        elif obj.goal_type == 'duration':
            total = Workout.objects.filter(
                user=obj.user,
                date__range=[obj.start_date, obj.end_date]
            ).aggregate(Sum('duration'))['duration__sum'] or 0

        else:  # workouts count
            total = Workout.objects.filter(
                user=obj.user,
                date__range=[obj.start_date, obj.end_date]
            ).count()

        return min(100, int((total / obj.target_value) * 100)) if obj.target_value else 0

    def get_status(self, obj):
        progress = self.get_progress(obj)
        if progress >= 100:
            return "completed"
        elif progress >= 50:
            return "on_track"
        return "behind"
