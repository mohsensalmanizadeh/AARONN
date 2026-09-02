
from rest_framework.generics import ListAPIView
from .models import Project
from .serializers import ProjectSerializer


class ProjectListAPIView(ListAPIView):
    serializer_class = ProjectSerializer

    def get_queryset(self):
        return Project.objects.filter(is_active=True)