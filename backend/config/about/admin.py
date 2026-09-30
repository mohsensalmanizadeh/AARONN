
from django.contrib import admin
from .models import About, AboutLink


class AboutLinkInline(admin.TabularInline):
    model = AboutLink
    extra = 1


class AboutAdmin(admin.ModelAdmin):
    list_display = ("user", "subtitle")
    search_fields = ("user__username", "subtitle")
    inlines = [AboutLinkInline]


admin.site.register(About, AboutAdmin)