from django.db import models

class Control(models.Model):
    codigo = models.CharField(max_length=50, unique=True)
    consola = models.ForeignKey(
        'api.Consola',
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='controles'
    )
    disponible = models.BooleanField(default=True)

    class Meta:
        db_table = 'controles'
        verbose_name = 'Control'
        verbose_name_plural = 'Controles'

    def __str__(self):
        return self.codigo
