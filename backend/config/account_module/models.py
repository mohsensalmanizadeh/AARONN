from django.contrib.auth.models import User
from django.db import models


class Profile(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="profile",
        null=True,
        blank=True,
        verbose_name="کاربر"
    )
    name = models.CharField("نام", max_length=100, null=True, blank=True)
    title = models.CharField("عنوان", max_length=200)
    bio = models.TextField("معرفی")
    image = models.ImageField("تصویر پروفایل", upload_to="profile/")
    button_text = models.CharField("متن دکمه", max_length=100, null=True, blank=True)
    button_url = models.CharField("آدرس دکمه", max_length=255, null=True, blank=True)

    class Meta:
        verbose_name = "پروفایل"
        verbose_name_plural = "پروفایل‌ها"

    def __str__(self):
        return self.name or "پروفایل اصلی"