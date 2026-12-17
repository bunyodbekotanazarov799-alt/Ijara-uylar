from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

from .models import Listing

PAYLOAD = {"district": "Chilonzor", "rooms": 2, "area": 54, "floor": 3, "floors": 9, "price": 350,
           "phone": "+998 90 123 45 67", "metro": "", "note": "", "amenities": ["ac", "net"]}


class ModerationFlowTests(APITestCase):
    def setUp(self):
        U = get_user_model()
        self.owner = U.objects.create_user("owner", password="x12345678")
        self.other = U.objects.create_user("other", password="x12345678")
        self.staff = U.objects.create_user("mod", password="x12345678", is_staff=True)

    def test_anonymous_cannot_submit(self):
        self.assertIn(self.client.post("/api/listings/", PAYLOAD, format="json").status_code, (401, 403))

    def test_pending_hidden_until_approved(self):
        self.client.force_login(self.owner)
        r = self.client.post("/api/listings/", PAYLOAD, format="json")
        self.assertEqual(r.status_code, 201)
        pk = r.data["id"]
        self.client.logout()
        self.assertEqual(self.client.get("/api/listings/").data, [])
        self.client.force_login(self.staff)
        self.assertEqual(self.client.post(f"/api/listings/{pk}/approve/").status_code, 200)
        self.client.logout()
        data = self.client.get("/api/listings/").data
        self.assertEqual(len(data), 1)
        self.assertNotIn("ownerId", data[0])

    def test_other_user_cannot_withdraw(self):
        l = Listing.objects.create(owner=self.owner, **{k: v for k, v in PAYLOAD.items()})
        self.client.force_login(self.other)
        self.assertEqual(self.client.post(f"/api/listings/{l.pk}/withdraw/").status_code, 404)

    def test_non_staff_cannot_approve(self):
        l = Listing.objects.create(owner=self.owner, **PAYLOAD)
        self.client.force_login(self.owner)
        self.assertEqual(self.client.post(f"/api/listings/{l.pk}/approve/").status_code, 403)

    def test_pending_limit(self):
        self.client.force_login(self.owner)
        for _ in range(3):
            self.assertEqual(self.client.post("/api/listings/", PAYLOAD, format="json").status_code, 201)
        self.assertEqual(self.client.post("/api/listings/", PAYLOAD, format="json").status_code, 429)
