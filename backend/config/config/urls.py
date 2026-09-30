
from django.contrib import admin
from django.urls import path, include
from django.conf.urls.static import static
from config import settings



urlpatterns = [


    path('admin/', admin.site.urls),

    path('', include('home.urls')),
    path("api-auth/", include("rest_framework.urls")),

    path('api/site-data/', include('site_data.urls')),

    path("api/account/", include("account_module.urls")),

    path("api/projects/", include("projects.urls")),

    path('api/about/', include('about.urls')),
]



if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
