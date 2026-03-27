from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import UserMeView, UserViewSet
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
router_users = DefaultRouter()
router_users.register(prefix='users', viewset=UserViewSet, basename='users')

urlpatterns = [
    path('authme/me/', UserMeView.as_view(), name='auth-me'),
    path('auth/token/', TokenObtainPairView.as_view(), name='token-obtain-pair'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
]

