from django.shortcuts import render
from rest_framework import viewsets
from .models import Your_Model
from rest_framework import permissions
from .serializers import YourModelSerializer

class YourModelViewSet(viewsets.ModelViewSet):
              queryset = Your_Model.objects.all()
              serializer_class = YourModelSerializer
              permission_classes = [permissions.AllowAny]