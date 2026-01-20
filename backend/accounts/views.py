from django.shortcuts import render
from rest_framework.views import APIView 
from rest_framework.response import Response 
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from rest_framework.permissions import AllowAny
from .serializers import RegisterSerializer
from django.contrib.auth import authenticate
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from .models import CustomUser
from .models import CampaignRegistration, Campaign
import razorpay
from .models import Donation
from rest_framework.permissions import IsAuthenticated
from django.conf import settings
from accounts.models import CampaignRegistration
from rest_framework_simplejwt.tokens import RefreshToken


@method_decorator(csrf_exempt, name="dispatch")
class RegisterView(APIView):

    # authentication_classes = []
    permission_classes = [AllowAny]


    def post(self, request):
     serializer = RegisterSerializer(data=request.data)

     if serializer.is_valid():
        serializer.save()
        return Response({"message": "User registered successfully"}, status=201)

     print("❌ SIGNUP ERROR:", serializer.errors)
     return Response(serializer.errors, status=400)
    

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(username=username, password=password)

        if not user:
            return Response({"error": "Invalid credentials"}, status=401)

        refresh = RefreshToken.for_user(user)

        return Response({
            "access": str(refresh.access_token),
            "user": {
                "username": user.username,
                "email": user.email,
                "fullname": user.fullname,
                "mobile": user.mobile,
                "gender": user.gender,
                "is_admin": user.is_staff
            }
        })

    
@method_decorator(csrf_exempt, name="dispatch")
class UpdateProfileView(APIView):
   permission_classes=[AllowAny]

   def put(self,request):
      username=request.data.get("username")
      
      try:
        user = CustomUser.objects.get(username=username)
      except CustomUser.DoesNotExist:
            return Response({"error": "User not found"}, status=404)
      
      user.fullname = request.data.get("fullname", user.fullname)
      user.country = request.data.get("country", user.country)
      user.dob = request.data.get("dob", user.dob)
      user.mobile = request.data.get("mobile", user.mobile)
      user.gender = request.data.get("gender", user.gender)

      user.save()

      return Response({
          "username": user.username,
          "email": user.email,   
            "fullname": user.fullname,
            "email": user.email,
            "country": user.country,
            "dob": user.dob,
            "mobile": user.mobile,
            "gender": user.gender
      })
   

    
@method_decorator(csrf_exempt, name="dispatch")
class UpdateCampaignView(APIView):
    permission_classes = [AllowAny]  # OK for college project

    def put(self, request, pk):
        try:
            campaign = Campaign.objects.get(id=pk)
        except Campaign.DoesNotExist:
            return Response({"error": "Campaign not found"}, status=404)

        campaign.title = request.data.get("title", campaign.title)
        campaign.description = request.data.get("description", campaign.description)
        campaign.target_amount = request.data.get("target_amount", campaign.target_amount)

        if request.FILES.get("image"):
            campaign.image = request.FILES.get("image")

        campaign.save()

        return Response({"message": "Campaign updated successfully"})

    
@method_decorator(csrf_exempt, name="dispatch")
class CreateCampaignView(APIView):
    permission_classes = [AllowAny]  # OK for college project

    def post(self, request):
        Campaign.objects.create(
            title=request.data.get("title"),
            description=request.data.get("description"),
            target_amount=request.data.get("target_amount"),
            image=request.FILES.get("image")
        )

        return Response({"message": "Campaign created successfully"}, status=201)
    

class CreateDonationOrderView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        try:
            username = request.data.get("username")
            campaign_id = request.data.get("campaign_id")
            amount = int(request.data.get("amount"))

            user = CustomUser.objects.get(username=username)
            campaign = Campaign.objects.get(id=campaign_id)

            client = razorpay.Client(
                auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)
            )

            order = client.order.create({
                "amount": amount * 100,
                "currency": "INR",
                "payment_capture": 1
            })

            donation = Donation.objects.create(
                user=user,
                campaign=campaign,
                amount=amount,
                razorpay_order_id=order["id"],
                status="Pending"
            )

            return Response({
                "order_id": order["id"],
                "razorpay_key": settings.RAZORPAY_KEY_ID,
                "donation_id": donation.id
            })

        except Exception as e:
            print("❌ DONATION ERROR:", e)
            return Response({"error": str(e)}, status=500)

class VerifyPaymentView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        donation = Donation.objects.get(id=request.data.get("donation_id"))

        donation.razorpay_payment_id = request.data.get("razorpay_payment_id")
        donation.razorpay_signature = request.data.get("razorpay_signature")
        donation.status = "Completed"
        donation.save()

        donation.campaign.current_amount += donation.amount
        donation.campaign.save()

        return Response({"message": "Payment verified"})


class UserDonationHistoryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        donations = Donation.objects.filter(user=request.user).select_related("campaign")

        data = []
        for d in donations:
            data.append({
                "campaign": d.campaign.title,
                "amount": d.amount,
                "status": d.status,
                "date": d.created_at,
                "payment_id": d.razorpay_payment_id,
            })

        return Response(data)

class RegisterCampaignView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        try:
            username = request.data.get("username")
            campaign_id = request.data.get("campaign_id")

            if not username or not campaign_id:
                return Response({"error": "Missing data"}, status=400)

            user = CustomUser.objects.get(username=username)
            campaign = Campaign.objects.get(id=campaign_id)

            obj, created = CampaignRegistration.objects.get_or_create(
                user=user,
                campaign=campaign
            )

            if not created:
                return Response(
                    {"message": "Already registered for this campaign"},
                    status=400
                )

            return Response({"message": "Registered successfully"})

        except CustomUser.DoesNotExist:
            return Response({"error": "User not found"}, status=404)

        except Campaign.DoesNotExist:
            return Response({"error": "Campaign not found"}, status=404)

        except Exception as e:
            print("❌ REGISTER ERROR:", e)
            return Response({"error": "Server error"}, status=500)
