from django.contrib import admin

from .models import SiteSetting, SocialLink



class SiteSettingAdmin(admin.ModelAdmin):
    list_display = ("id", "email", "phone", "address")


class SocialLinkAdmin(admin.ModelAdmin):
    list_display = ("name", "url", "is_active", "order")
    list_filter = ("is_active",)
    list_editable = ("is_active", "order")
    search_fields = ("name",)
    ordering = ("order",)


admin.site.register(SiteSetting, SiteSettingAdmin)
admin.site.register(SocialLink, SocialLinkAdmin)