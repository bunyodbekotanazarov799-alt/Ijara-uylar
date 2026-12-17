from django.contrib.auth import login, logout
from django.contrib.auth.forms import UserCreationForm
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone
from django.views.decorators.csrf import ensure_csrf_cookie
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action, api_view
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle

from .models import MAX_PENDING_PER_USER, Listing
from .serializers import ListingSerializer, PublicListingSerializer


@ensure_csrf_cookie
def index(request):
    return render(request, "listings/index.html")


def logout_view(request):
    logout(request)
    return redirect("/")


def signup(request):
    form = UserCreationForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        login(request, form.save())
        return redirect("/")
    return render(request, "registration/signup.html", {"form": form})


@api_view(["GET"])
def me(request):
    u = request.user
    return Response({
        "authenticated": u.is_authenticated,
        "id": u.pk if u.is_authenticated else None,
        "username": u.get_username() if u.is_authenticated else "",
        "is_staff": bool(u.is_authenticated and u.is_staff),
    })


class ListingViewSet(mixins.ListModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet):
    """
    GET  /api/listings/                      public, approved listings
    POST /api/listings/                      signed-in user submits a listing (goes to moderation)
    GET  /api/listings/mine/                 the user's own listings with their status
    POST /api/listings/<id>/withdraw/        owner withdraws a pending listing
    POST /api/listings/<id>/request-removal/ owner asks to take a published listing down
    GET  /api/listings/queue/                staff: all non-draft listings
    POST /api/listings/<id>/approve|reject|unpublish/   staff only
    """

    queryset = Listing.objects.all()
    serializer_class = ListingSerializer

    def get_permissions(self):
        if self.action == "list":
            return [AllowAny()]
        if self.action in ("queue", "approve", "reject", "unpublish"):
            return [IsAdminUser()]
        return [IsAuthenticated()]

    def get_throttles(self):
        if self.action == "create":
            self.throttle_scope = "submit"
            return [ScopedRateThrottle()]
        return []

    def list(self, request, *args, **kwargs):
        qs = Listing.objects.filter(status=Listing.Status.APPROVED)[:200]
        return Response(PublicListingSerializer(qs, many=True).data)

    def create(self, request, *args, **kwargs):
        pending = Listing.objects.filter(owner=request.user, status=Listing.Status.PENDING).count()
        if pending >= MAX_PENDING_PER_USER:
            return Response({"detail": "Too many pending listings."}, status=status.HTTP_429_TOO_MANY_REQUESTS)
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)
        ser.save(owner=request.user)
        return Response(ser.data, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=["get"])
    def mine(self, request):
        qs = Listing.objects.filter(owner=request.user)
        return Response(ListingSerializer(qs, many=True).data)

    @action(detail=False, methods=["get"])
    def queue(self, request):
        return Response(ListingSerializer(Listing.objects.all()[:500], many=True).data)

    # ---- transitions ----
    def _move(self, obj, allowed_from, **changes):
        if obj.status not in allowed_from:
            return Response({"detail": f"Not allowed from status '{obj.status}'."}, status=status.HTTP_409_CONFLICT)
        for k, v in changes.items():
            setattr(obj, k, v)
        obj.save()
        return Response(ListingSerializer(obj).data)

    @action(detail=True, methods=["post"])
    def withdraw(self, request, pk=None):
        obj = get_object_or_404(Listing, pk=pk, owner=request.user)
        return self._move(obj, [Listing.Status.PENDING], status=Listing.Status.WITHDRAWN)

    @action(detail=True, methods=["post"], url_path="request-removal")
    def request_removal(self, request, pk=None):
        obj = get_object_or_404(Listing, pk=pk, owner=request.user)
        return self._move(obj, [Listing.Status.APPROVED], remove_requested=True)

    @action(detail=True, methods=["post"])
    def approve(self, request, pk=None):
        obj = get_object_or_404(Listing, pk=pk)
        return self._move(obj, [Listing.Status.PENDING], status=Listing.Status.APPROVED,
                          published_at=timezone.now(), reason="")

    @action(detail=True, methods=["post"])
    def reject(self, request, pk=None):
        obj = get_object_or_404(Listing, pk=pk)
        reason = str(request.data.get("reason", ""))[:200]
        return self._move(obj, [Listing.Status.PENDING], status=Listing.Status.REJECTED, reason=reason)

    @action(detail=True, methods=["post"])
    def unpublish(self, request, pk=None):
        obj = get_object_or_404(Listing, pk=pk)
        return self._move(obj, [Listing.Status.APPROVED], status=Listing.Status.UNPUBLISHED)
