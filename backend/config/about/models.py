from django.db import models

from django.db import models
from django.contrib.auth.models import User


class About(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="about",
        verbose_name="کاربر"
    )
    subtitle = models.CharField("توضیح کوتاه", max_length=300)

    description = models.TextField(verbose_name="توضیحات")

    image_1 = models.ImageField("تصویر اول",upload_to="about/")

    image_2 = models.ImageField("تصویر دوم",upload_to="about/")

    class Meta:
        verbose_name = "درباره ما"
        verbose_name_plural = "درباره ما"

    def __str__(self):
        return f"درباره {self.user.username}"


class AboutLink(models.Model):
    about = models.ForeignKey(
        About,
        on_delete=models.CASCADE,
        related_name="links",
        verbose_name="درباره ما"
    )
    title = models.CharField("عنوان لینک", max_length=50)
    url = models.URLField(verbose_name="لینک")

    class Meta:
        verbose_name = "لینک درباره ما"
        verbose_name_plural = "لینک‌های درباره ما"

    def __str__(self):
        return self.title