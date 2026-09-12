from rest_framework.generics import ListAPIView, RetrieveAPIView
from .models import Project
from .serializers import ProjectListSerializer, ProjectHomeSerializer, ProjectDetailSerializer


class ProjectListAPIView(ListAPIView):
    serializer_class = ProjectListSerializer

    def get_queryset(self):
        return Project.objects.filter(is_active=True)


class ProjectHomeListAPIView(ListAPIView):
    serializer_class = ProjectHomeSerializer

    def get_queryset(self):
        return Project.objects.filter(
            is_active=True,
            is_featured=True
        ).prefetch_related("works")[:5]


class ProjectDetailAPIView(RetrieveAPIView):
    serializer_class = ProjectDetailSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return Project.objects.filter(
            is_active=True
        ).prefetch_related("works", "gallery")