from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.permissions import IsAuthenticated
from .models import Project
from .serializers import ProjectListSerializer, ProjectHomeSerializer, ProjectDetailSerializer



class ProjectListAPIView(ListAPIView):
    serializer_class = ProjectListSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Project.objects.filter(
            user=self.request.user,
            is_active=True
        )

class ProjectHomeListAPIView(ListAPIView):
    serializer_class = ProjectHomeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Project.objects.filter(
            user=self.request.user,
            is_active=True,
            is_featured=True
        ).prefetch_related("works")[:5]



class ProjectDetailAPIView(RetrieveAPIView):
    serializer_class = ProjectDetailSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = "slug"

    def get_queryset(self):
        return Project.objects.filter(
            user=self.request.user,
            is_active=True
        )

