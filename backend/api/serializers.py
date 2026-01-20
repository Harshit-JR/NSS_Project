from rest_framework import serializers
from .models import Your_Model

class YourModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Your_Model
        fields = '__all__'