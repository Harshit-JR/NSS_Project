from rest_framework.views import APIView
from rest_framework.response import Response

class HomeDataView(APIView):
    def get(self, request):
        return Response({
            "message": "Backend connected successfully",
            "cards": [
                {
                    "title": "Let's Grow Together",
                    "description": "Kindly donate to help",
                    "current": 5638,
                    "total": 10000,
                    "image": "/images/imageone.jpg"
                }
            ]
        })
