from django.contrib import admin
from .models import Donation
from .models import CampaignRegistration




@admin.register(CampaignRegistration)
class CampaignRegistrationAdmin(admin.ModelAdmin):
    list_display = ("user", "campaign", "registered_at")
    search_fields = ("user__username", "campaign__title")

    
@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "campaign",
        "amount",
        "status",
        "created_at",
    )

    actions = ["export_as_csv"]

    def export_as_csv(self, request, queryset):
        import csv
        from django.http import HttpResponse

        response = HttpResponse(content_type="text/csv")
        response["Content-Disposition"] = 'attachment; filename="donations.csv"'

        writer = csv.writer(response)
        writer.writerow([
            "User",
            "Email",
            "Campaign",
            "Amount",
            "Status",
            "Date",
            "Payment ID",
        ])

        for d in queryset:
            writer.writerow([
                d.user.username,
                d.user.email,
                d.campaign.title,
                d.amount,
                d.status,
                d.created_at,
                d.razorpay_payment_id,
            ])

        return response

    export_as_csv.short_description = "Export selected donations to CSV"
