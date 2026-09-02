from django.db import models



class Project(models.Model):
    title = models.CharField("عنوان پروژه", max_length=200)
    client = models.CharField("مشتری", max_length=100)
    image = models.ImageField("تصویر پروژه", upload_to="projects/")
    order = models.PositiveIntegerField("ترتیب نمایش", default=0)
    is_active = models.BooleanField("فعال", default=True)

    class Meta:
        verbose_name = "پروژه"
        verbose_name_plural = "پروژه‌ها"
        ordering = ["order"]

    def __str__(self):
        return self.title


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