
from rest_framework.generics import RetrieveAPIView
from .models import Profile
from .serializers import ProfileSerializer




class ProfileAPIView(RetrieveAPIView):
    serializer_class = ProfileSerializer

    def get_object(self):
        if self.request.user.is_authenticated:
            profile = Profile.objects.filter(user=self.request.user).first()

            if profile:
                return profile

        return Profile.objects.filter(user__isnull=True).first()