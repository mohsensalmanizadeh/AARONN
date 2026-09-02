from django.urls import path

from . import views


urlpatterns = [

    path("main-profile/", views.ProfileAPIView.as_view(), name="profile"),


]