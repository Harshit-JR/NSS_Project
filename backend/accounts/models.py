from django.db import models
from django.contrib.auth.models import AbstractUser

class CustomUser(AbstractUser):
    class GenderOptions(models.TextChoices):
        MALE = 'Male', 'Male'
        FEMALE = 'Female', 'Female'
        RATHER_NOT_SAY = 'Rather-not-say', 'Rather Not Say'
        NONE = 'None', 'None'


    fullname = models.CharField(max_length=50, null=True, blank=True)
    country = models.CharField(max_length=20, null=True, blank=True)
    email = models.EmailField(unique=True)
    dob = models.DateField(null=True, blank=True)
    mobile = models.CharField(max_length=13, unique=True, null=True,blank=True)
    gender = models.CharField(max_length=20,choices=GenderOptions.choices,default=GenderOptions.NONE,)

class Campaign(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    target_amount = models.IntegerField()
    current_amount = models.IntegerField(default=0)
    image = models.ImageField(upload_to="campaign_images/", null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class CampaignRegistration(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    campaign = models.ForeignKey(Campaign, on_delete=models.CASCADE)
    registered_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "campaign")

    def __str__(self):
        return f"{self.user.username} registered for {self.campaign.title}"

class Donation(models.Model):
    STATUS_CHOICES = (
        ("Pending", "Pending"),
        ("Success", "Success"),
        ("Failed", "Failed"),
    )

    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    campaign = models.ForeignKey(Campaign, on_delete=models.CASCADE)
    amount = models.IntegerField()

    razorpay_order_id = models.CharField(max_length=100)
    razorpay_payment_id = models.CharField(max_length=100, null=True, blank=True)
    razorpay_signature = models.CharField(max_length=200, null=True, blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Pending"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.campaign.title} - {self.amount}"

class CampaignRegistration(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    campaign = models.ForeignKey(Campaign, on_delete=models.CASCADE)
    registered_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "campaign")

    def __str__(self):
        return f"{self.user.username} → {self.campaign.title}"
