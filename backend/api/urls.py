from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import YourModelViewSet

router = DefaultRouter()
router.register(r'mdata', YourModelViewSet)

urlpatterns = router.urls

# [
#     path('', include(router.urls)),
# ]
