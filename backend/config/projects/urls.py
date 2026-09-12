
from django.urls import path
from . import views

urlpatterns = [
    path("", views.ProjectListAPIView.as_view(), name="projects"),

    path("home/", views.ProjectHomeListAPIView.as_view(), name="projects-home"),

    path("<slug:slug>/", views.ProjectDetailAPIView.as_view(), name="project-detail"),


]