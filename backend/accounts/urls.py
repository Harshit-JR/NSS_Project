from django.urls import path
from .views import RegisterCampaignView
from .views import UserDonationHistoryView
from .views import (
    RegisterView,
    LoginView,
    UpdateProfileView,
    CreateCampaignView,
    UpdateCampaignView,
    CreateDonationOrderView,
    VerifyPaymentView
)



urlpatterns = [
    path("Signup/", RegisterView.as_view()),
    path("register-campaign/", RegisterCampaignView.as_view()),
    path("Login/", LoginView.as_view()),
    path("UpdateProfile/", UpdateProfileView.as_view()),
    path("update-campaign/<int:pk>/", UpdateCampaignView.as_view()),
    path("create-campaign/", CreateCampaignView.as_view()),
    path("create-donation-order/", CreateDonationOrderView.as_view()),
    path("verify-payment/", VerifyPaymentView.as_view()),
    path("my-donations/", UserDonationHistoryView.as_view()),
]
