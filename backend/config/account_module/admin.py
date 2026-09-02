from django.contrib import admin
from .models import Profile


class ProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "title", "button_text")
    search_fields = ("name", "title")


admin.site.register(Profile, ProfileAdmin)