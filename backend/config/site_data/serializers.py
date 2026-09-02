from rest_framework import serializers

from .models import SiteSetting, SocialLink


class SiteSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSetting
        fields = [
            "id",
            "logo",
            "email",
            "phone",
            "address",
            "copyright_text",
        ]


class SocialLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLink
        fields = [
            "id",
            "name",
            "url",
            "icon",
            "is_active",
            "order",
        ]