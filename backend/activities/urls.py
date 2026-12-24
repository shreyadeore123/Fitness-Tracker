from django.urls import path
from .views import ActivityDetailView
from .views import (
    DailyActivityListCreateView,
    ActivitySummaryView,
    ActivityProgressView,
)

urlpatterns = [
    path('<int:pk>/', ActivityDetailView.as_view()),
    path('', DailyActivityListCreateView.as_view()),   # GET / POST
    path('summary/', ActivitySummaryView.as_view()),   # summary
    path('progress/', ActivityProgressView.as_view()), # progress
]
