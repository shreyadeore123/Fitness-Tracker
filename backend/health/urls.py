from django.urls import path
from .views import HealthDetailView
from .views import HealthListCreateView, HealthTrendsView

urlpatterns = [
    path('<int:pk>/', HealthDetailView.as_view()),
    path('', HealthListCreateView.as_view(), name='health-list-create'),
    path('trends/', HealthTrendsView.as_view(), name='health-trends'),
]
