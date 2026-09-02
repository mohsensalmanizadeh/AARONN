from django.urls import path
from . import views

urlpatterns = [


    path("", views.ProjectListAPIView.as_view(), name="projects"),


]


