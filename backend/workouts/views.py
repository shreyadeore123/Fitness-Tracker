from datetime import date, timedelta

from django.db.models import Sum
from rest_framework.generics import RetrieveUpdateDestroyAPIView
from rest_framework.generics import ListCreateAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Workout
from .serializers import WorkoutSerializer

class WorkoutListCreateView(ListCreateAPIView):
    """
    GET /api/workouts/  -> list workouts for the authenticated user
    POST /api/workouts/ -> create a workout for the authenticated user
    """

    serializer_class = WorkoutSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Workout.objects.filter(user=self.request.user).order_by("-date", "-id")

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class WorkoutSummaryView(APIView):
    """
    GET /api/workouts/summary/

    Returns totals limited to the last 30 days. The React dashboard labels
    this as "Last 30 days", so we mirror that behaviour here.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        last_30_days = date.today() - timedelta(days=29)
        qs = Workout.objects.filter(user=request.user, date__range=[last_30_days, date.today()])

        aggregates = qs.aggregate(
            total_duration=Sum("duration"),
            total_calories=Sum("calories_burned"),
        )

        data = {
            "total_workouts": qs.count(),
            "total_duration": aggregates["total_duration"] or 0,
            "total_calories": aggregates["total_calories"] or 0,
        }
        return Response(data)


class WorkoutProgressView(APIView):
    """
    GET /api/workouts/progress/

    Returns lifetime totals across all workouts for the authenticated user.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        workouts = Workout.objects.filter(user=request.user)

        aggregates = workouts.aggregate(
            total_duration=Sum("duration"),
            total_calories=Sum("calories_burned"),
        )

        data = {
            "total_workouts": workouts.count(),
            "total_duration": aggregates["total_duration"] or 0,
            "total_calories": aggregates["total_calories"] or 0,
        }

        return Response(data)

class WorkoutDetailView(RetrieveUpdateDestroyAPIView):
    serializer_class = WorkoutSerializer

    def get_queryset(self):
        return Workout.objects.filter(user=self.request.user)
