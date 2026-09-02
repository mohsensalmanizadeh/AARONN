from rest_framework import serializers
from .models import Project, ProjectWork

class ProjectWorkSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectWork
        fields = ["id", "title"]

class ProjectSerializer(serializers.ModelSerializer):
    works = ProjectWorkSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "client",
            "image",
            "works",
        ]