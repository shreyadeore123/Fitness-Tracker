from rest_framework.generics import RetrieveUpdateDestroyAPIView
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Avg, Count
from .models import HealthMetric
from .serializers import HealthMetricSerializer


class HealthListCreateView(generics.ListCreateAPIView):
    serializer_class = HealthMetricSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return HealthMetric.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class HealthTrendsView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = HealthMetric.objects.filter(user=request.user).aggregate(
            avg_weight=Avg('weight'),
            avg_heart_rate=Avg('heart_rate'),
            total_records=Count('id')
        )
        return Response(data)


class HealthDetailView(RetrieveUpdateDestroyAPIView):
    serializer_class = HealthMetricSerializer

    def get_queryset(self):
        return HealthMetric.objects.filter(user=self.request.user)
