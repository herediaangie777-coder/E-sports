from django.db import models

class Consola(models.Model):
    nombre = models.CharField(max_length=100)
    plataforma = models.ForeignKey(
        'api.Plataforma',
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='consolas'
    )
    total_disponibles = models.IntegerField(default=0)
    en_uso = models.BooleanField(default=False)

    class Meta:
        db_table = 'consolas'
        verbose_name = 'Consola'
        verbose_name_plural = 'Consolas'

    def registrar_entrada(self):
        self.total_disponibles += 1
        self.save()

    def registrar_salida(self):
        if self.total_disponibles <= 0:
            raise ValueError("No hay consolas disponibles.")
        self.total_disponibles -= 1
        self.save()

    def __str__(self):
        return self.nombre
