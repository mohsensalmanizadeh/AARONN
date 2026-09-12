from rest_framework import serializers
from .models import Project, ProjectWork, ProjectGallery

class ProjectWorkSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectWork
        fields = ["id", "title"]

class ProjectGallerySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectGallery
        fields = ["id", "image"]

class ProjectListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ["id", "title", "slug", "color", "image"]

class ProjectHomeSerializer(serializers.ModelSerializer):
    works = ProjectWorkSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = ["id", "title", "client", "image", "works"]

class ProjectDetailSerializer(serializers.ModelSerializer):
    works = ProjectWorkSerializer(many=True, read_only=True)
    gallery = ProjectGallerySerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "slug",
            "client",
            "color",
            "image",
            "works",
            "gallery",
        ]