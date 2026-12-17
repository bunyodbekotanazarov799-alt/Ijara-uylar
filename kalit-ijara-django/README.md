# Kalit Ijara — Django + DRF

Toshkentda tekshirilgan ijara eʼlonlari sayti. Frontend — bitta HTML sahifa (UZ/RU, qorongʻi rejim, taqqoslash, kalkulyator), backend — Django va Django REST Framework.

## Ishga tushirish

```bash
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations listings
python manage.py migrate
python manage.py createsuperuser   # bu hisob moderator boʻladi
python manage.py runserver
```

Sayt: http://127.0.0.1:8000/ · Django admin: http://127.0.0.1:8000/admin/

Testlar: `python manage.py test`

## Qanday ishlaydi

1. Foydalanuvchi `/signup/` orqali hisob ochadi va sahifadagi formadan eʼlon yuboradi. Eʼlon `pending` holatida saqlanadi va hammaga koʻrinmaydi.
2. “Mening eʼlonlarim” boʻlimida egasi holatni koʻradi, tekshiruvdagini qaytarib oladi, chop etilganini olib tashlashni soʻraydi.
3. Moderator (`is_staff`) sahifadagi “Moderatsiya” boʻlimida yoki `/admin/` da eʼlonni tasdiqlaydi, sabab bilan rad etadi yoki chop etishni bekor qiladi.
4. Faqat `approved` eʼlonlar ommaviy API va saytda koʻrinadi (telefon raqami bilan). Sahifadagi “Namuna” kartalar — faqat koʻrgazma uchun, ular JS ichida.

## API

| Usul | Yoʻl | Kim |
|---|---|---|
| GET | `/api/me/` | hamma |
| GET | `/api/listings/` | hamma (faqat chop etilganlar) |
| POST | `/api/listings/` | tizimga kirgan (1 soatda 10 ta, 3 tadan koʻp kutayotgani boʻlmasin) |
| GET | `/api/listings/mine/` | tizimga kirgan |
| POST | `/api/listings/<id>/withdraw/` · `request-removal/` | eʼlon egasi |
| GET | `/api/listings/queue/` | moderator |
| POST | `/api/listings/<id>/approve/` · `reject/` · `unpublish/` | moderator |

## Struktura

```
manage.py, requirements.txt
config/                 sozlamalar, urls
listings/models.py      Listing modeli (holatlar, validatsiya)
listings/serializers.py ommaviy va egasi/moderator serializerlari
listings/views.py       API, kirish/chiqish/roʻyxatdan oʻtish
listings/admin.py       Django admin (ommaviy tasdiqlash)
listings/templates/     index.html, login, signup
listings/static/        style.css, app.js
```

## Ishlab chiqarishga chiqarishdan oldin

- `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=0`, `DJANGO_ALLOWED_HOSTS`, `DJANGO_CSRF_ORIGINS` muhit oʻzgaruvchilarini qoʻying.
- SQLite oʻrniga PostgreSQL, statik fayllar uchun `collectstatic` va gunicorn + nginx (yoki whitenoise) ishlating.
- Hozir `/logout/` GET orqali ishlaydi (oddiylik uchun). Jiddiy foydalanishda POST formasiga oʻtkazing.
- Yoʻq: rasm yuklash, sharhlar, elektron shartnoma, toʻlov. Keyingi qadamlar.
