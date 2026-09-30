from rest_framework import serializers
from .models import About, AboutLink


class AboutLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutLink
        fields = ["id", "title", "url"]


class AboutSerializer(serializers.ModelSerializer):
    links = AboutLinkSerializer(many=True, read_only=True)

    class Meta:
        model = About
        fields = [
            "id",
            "subtitle",
            "description",
            "image_1",
            "image_2",
            "links",
        ]