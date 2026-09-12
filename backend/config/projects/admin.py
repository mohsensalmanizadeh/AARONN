from django.contrib import admin
from .models import Project, ProjectWork, ProjectGallery

class ProjectWorkInline(admin.TabularInline):
    model = ProjectWork
    extra = 1

class ProjectGalleryInline(admin.TabularInline):
    model = ProjectGallery
    extra = 1

class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "user", "client", "is_featured", "is_active")
    list_filter = ("is_active", "is_featured", "user")
    search_fields = ("title", "client", "user__username")
    list_editable = ("is_featured", "is_active")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [ProjectWorkInline, ProjectGalleryInline]

admin.site.register(Project, ProjectAdmin)