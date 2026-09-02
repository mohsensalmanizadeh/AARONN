from django.db import models

from django.db import models


class SiteSetting(models.Model):
    logo = models.ImageField("لوگو", upload_to="site/")

    email = models.EmailField("ایمیل")

    phone = models.CharField("شماره تلفن", max_length=30)

    address = models.CharField("آدرس", max_length=255)

    copyright_text = models.CharField("متن کپی‌رایت", max_length=255)

    class Meta:
        verbose_name = "تنظیمات سایت"
        verbose_name_plural = "تنظیمات سایت"

    def __str__(self):
        return "Site Settings"


class SocialLink(models.Model):
    name = models.CharField("نام شبکه اجتماعی", max_length=50)

    url = models.URLField("آدرس شبکه اجتماعی")

    icon = models.ImageField("آیکون", upload_to="social_icons/")

    is_active = models.BooleanField("فعال", default=True)

    order = models.PositiveIntegerField("ترتیب نمایش", default=0)

    class Meta:
        verbose_name = "لینک شبکه اجتماعی"
        verbose_name_plural = "لینک‌های شبکه‌های اجتماعی"
        ordering = ["order"]

    def __str__(self):
        return self.name