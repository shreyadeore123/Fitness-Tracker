from datetime import date, timedelta
from rest_framework.generics import RetrieveUpdateDestroyAPIView
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum, Count

from .models import DailyActivity
from .serializers import DailyActivitySerializer


class DailyActivityListCreateView(generics.ListCreateAPIView):
    serializer_class = DailyActivitySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return DailyActivity.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ActivitySummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        last_7_days = date.today() - timedelta(days=6)

        qs = DailyActivity.objects.filter(
            user=request.user,
            date__range=[last_7_days, date.today()]
        )

        aggregates = qs.aggregate(
            total_steps=Sum("steps"),
            days=Count("date", distinct=True),
            total_calories=Sum("calories_burned"),
        )

        return Response({
            "total_steps": aggregates["total_steps"] or 0,
            "avg_steps": (aggregates["total_steps"] or 0) / (aggregates["days"] or 1),
            "total_calories": aggregates["total_calories"] or 0,
        })


class ActivityProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        aggregates = DailyActivity.objects.filter(
            user=request.user
        ).aggregate(
            total_steps=Sum("steps"),
            total_calories=Sum("calories_burned"),
        )

        return Response({
            "total_steps": aggregates["total_steps"] or 0,
            "total_calories": aggregates["total_calories"] or 0,
        })


class ActivityDetailView(RetrieveUpdateDestroyAPIView):
    serializer_class = DailyActivitySerializer

    def get_queryset(self):
        return DailyActivity.objects.filter(user=self.request.user)
