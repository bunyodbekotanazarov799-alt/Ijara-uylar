from django.contrib import admin
from django.utils import timezone

from .models import Listing


@admin.register(Listing)
class ListingAdmin(admin.ModelAdmin):
    list_display = ("id", "district", "rooms", "area", "price", "phone", "status", "remove_requested", "owner", "created_at")
    list_filter = ("status", "district", "remove_requested")
    search_fields = ("phone", "note", "owner__username")
    actions = ["approve", "unpublish"]

    @admin.action(description="Tasdiqlash va chop etish")
    def approve(self, request, queryset):
        queryset.filter(status=Listing.Status.PENDING).update(status=Listing.Status.APPROVED, published_at=timezone.now())

    @admin.action(description="Chop etishni bekor qilish")
    def unpublish(self, request, queryset):
        queryset.filter(status=Listing.Status.APPROVED).update(status=Listing.Status.UNPUBLISHED)
