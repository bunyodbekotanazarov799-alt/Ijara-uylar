from rest_framework import serializers

from .models import AMENITIES, Listing


def _ms(dt):
    return int(dt.timestamp() * 1000)


class PublicListingSerializer(serializers.ModelSerializer):
    """What anonymous visitors see: approved listings only, no owner or moderation data."""

    createdAt = serializers.SerializerMethodField()

    class Meta:
        model = Listing
        fields = ["id", "district", "rooms", "area", "floor", "floors", "price", "phone", "metro", "note", "amenities", "createdAt"]

    def get_createdAt(self, obj):
        return _ms(obj.created_at)


class ListingSerializer(PublicListingSerializer):
    """Owner and moderator view, also used to create a listing."""

    removeRequested = serializers.BooleanField(source="remove_requested", read_only=True)
    ownerId = serializers.IntegerField(source="owner_id", read_only=True)

    class Meta:
        model = Listing
        fields = PublicListingSerializer.Meta.fields + ["status", "reason", "removeRequested", "ownerId"]
        read_only_fields = ["status", "reason"]

    def validate_amenities(self, value):
        if not isinstance(value, list) or any(k not in AMENITIES for k in value):
            raise serializers.ValidationError("Unknown amenity.")
        return sorted(set(value))

    def validate(self, attrs):
        if attrs.get("floors") is not None and attrs.get("floor") is not None and attrs["floors"] < attrs["floor"]:
            raise serializers.ValidationError({"floors": "Total floors cannot be less than the floor."})
        return attrs
