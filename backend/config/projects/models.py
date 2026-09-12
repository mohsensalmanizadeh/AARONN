from django.db import models
from django.utils.text import slugify
from django.core.exceptions import ValidationError
from django.contrib.auth.models import User
from django.db import models


class Project(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="projects",
        verbose_name="کاربر",

    )
    title = models.CharField("عنوان پروژه", max_length=200)
    slug = models.SlugField("اسلاگ", unique=True, max_length=200)
    client = models.CharField("مشتری", max_length=100)
    color = models.CharField("رنگ", max_length=20, default="#000000")
    image = models.ImageField("تصویر کاور", upload_to="projects/")
    is_active = models.BooleanField("فعال", default=True)
    is_featured = models.BooleanField(
        "نمایش در صفحه اصلی",
        default=False
    )

    class Meta:
        verbose_name = "پروژه"
        verbose_name_plural = "پروژه‌ها"

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def clean(self):
        if self.is_featured and self.user_id:
            featured_count = Project.objects.filter(
                user=self.user,
                is_featured=True
            ).exclude(pk=self.pk).count()

            if featured_count >= 5:
                raise ValidationError(
                    "هر کاربر حداکثر می‌تواند ۵ پروژه را در صفحه اصلی نمایش دهد."
                )

class ProjectWork(models.Model):

    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name="works",
        verbose_name="پروژه"
    )
    title = models.CharField("عنوان فعالیت", max_length=100)

    def __str__(self):
        return self.title


class ProjectGallery(models.Model):
    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name="gallery",
        verbose_name="پروژه"
    )
    image = models.ImageField("تصویر", upload_to="projects/gallery/")

    class Meta:
        verbose_name = "تصویر گالری"
        verbose_name_plural = "تصاویر گالری"

    def __str__(self):
        return f"{self.project.title} - تصویر گالری"
