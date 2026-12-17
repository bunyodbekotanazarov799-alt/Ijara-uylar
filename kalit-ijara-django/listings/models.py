from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator, RegexValidator
from django.db import models

DISTRICTS = [
    "Yunusobod", "Chilonzor", "Mirzo Ulugʻbek", "Shayxontohur", "Mirobod", "Yakkasaroy",
    "Olmazor", "Sergeli", "Yashnobod", "Uchtepa", "Bektemir", "Yangihayot",
]
AMENITIES = ["furn", "ac", "wash", "net", "park", "pets", "lift"]
MAX_PENDING_PER_USER = 3


class Listing(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Tekshiruvda"
        APPROVED = "approved", "Chop etilgan"
        REJECTED = "rejected", "Rad etilgan"
        WITHDRAWN = "withdrawn", "Qaytarib olingan"
        UNPUBLISHED = "unpublished", "Chop etish bekor qilingan"

    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="listings")
    district = models.CharField(max_length=40, choices=[(d, d) for d in DISTRICTS])
    rooms = models.PositiveSmallIntegerField(validators=[MinValueValidator(1), MaxValueValidator(9)])
    area = models.PositiveSmallIntegerField("area, m²", validators=[MinValueValidator(10), MaxValueValidator(500)])
    floor = models.PositiveSmallIntegerField(validators=[MinValueValidator(1), MaxValueValidator(60)])
    floors = models.PositiveSmallIntegerField(validators=[MinValueValidator(1), MaxValueValidator(60)])
    price = models.PositiveIntegerField("USD / month", validators=[MinValueValidator(50), MaxValueValidator(5000)])
    phone = models.CharField(max_length=24, validators=[RegexValidator(r"^\+?[0-9\s\-()]{9,18}$")])
    metro = models.CharField(max_length=40, blank=True)
    note = models.CharField(max_length=300, blank=True)
    amenities = models.JSONField(default=list, blank=True)

    status = models.CharField(max_length=12, choices=Status.choices, default=Status.PENDING, db_index=True)
    reason = models.CharField("rejection reason", max_length=200, blank=True)
    remove_requested = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    published_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.district}, {self.rooms} xona, ${self.price} ({self.get_status_display()})"
