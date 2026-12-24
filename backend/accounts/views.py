from django.contrib.auth import get_user_model
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .serializers import UserRegistrationSerializer


User = get_user_model()


class RegisterView(generics.CreateAPIView):
    """
    Simple registration endpoint used by the React frontend.

    Frontend expects:
    - URL: /api/register/
    - Method: POST
    - Body: { "username", "email", "password" }
    - On success: 201 with created user payload (password never returned)
    - On validation error: 400 with field-level errors
    """

    queryset = User.objects.all()
    serializer_class = UserRegistrationSerializer
    permission_classes = [AllowAny]

