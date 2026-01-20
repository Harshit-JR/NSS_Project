from rest_framework import serializers
from .models import CustomUser

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = ["username","email","password","fullname","country","dob","mobile","gender"]

    def create(self, validated_data):
        user = CustomUser.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            fullname=validated_data.get("fullname"),
            country=validated_data.get("country"),
            dob=validated_data.get("dob"),
            mobile=validated_data.get("mobile"),
            gender=validated_data.get("gender"),
        )
        return user
