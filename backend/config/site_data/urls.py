from django.urls import path

from site_data import views

urlpatterns = [

    path("site-settings/", views.SiteSettingAPIView.as_view(), name="site_settings"),
    path("social-links/", views.SocialLinkListAPIView.as_view(), name="social_links"),


]