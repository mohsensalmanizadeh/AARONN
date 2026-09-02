from rest_framework.generics import RetrieveAPIView, ListAPIView

from .models import SiteSetting, SocialLink
from .serializers import SiteSettingSerializer, SocialLinkSerializer


class SiteSettingAPIView(RetrieveAPIView):
    serializer_class = SiteSettingSerializer

    def get_object(self):
        return SiteSetting.objects.first()


class SocialLinkListAPIView(ListAPIView):
    serializer_class = SocialLinkSerializer

    def get_queryset(self):
        return SocialLink.objects.filter(is_active=True)