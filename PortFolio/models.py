from django.db import models


class ContactsForm(models.Model):
    email = models.EmailField(unique=True)
    subject = models.CharField(max_length=255)

    def __str__(self):
        return f'Contacts message from {self.email}'
    
    class Meta:
        verbose_name = 'ContactsForm'
        verbose_name_plural = 'ContactsForm'