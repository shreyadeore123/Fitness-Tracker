from django.urls import path

from .views import RegisterView


urlpatterns = [
    # POST /api/register/
    path("register/", RegisterView.as_view(), name="register"),
]

