from django.contrib import admin
from django.contrib.auth import views as auth_views
from django.urls import include, path

from listings import views as site_views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("listings.urls")),
    path("login/", auth_views.LoginView.as_view(template_name="registration/login.html"), name="login"),
    path("logout/", site_views.logout_view, name="logout"),
    path("signup/", site_views.signup, name="signup"),
    path("", site_views.index, name="index"),
]
