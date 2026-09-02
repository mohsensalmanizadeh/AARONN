from django.contrib import admin

# Register your models here.


from django.contrib import admin
from .models import Project, ProjectWork

class ProjectWorkInline(admin.TabularInline):
    model = ProjectWork
    extra = 1


class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "client", "order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("title", "client")
    list_editable = ("order", "is_active")
    inlines = [ProjectWorkInline]




admin.site.register(Project, ProjectAdmin)

