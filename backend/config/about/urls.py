from django.urls import path
from  . import  views
from about.models import About

urlpatterns = [

    path('',views.AboutAPIView.as_view(), name='about'),


]