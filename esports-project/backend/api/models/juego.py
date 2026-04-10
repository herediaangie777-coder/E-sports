from django.db import models

class Juego(models.Model):
    nombre = models.CharField(max_length=100)
    genero = models.CharField(max_length=100, blank=True, null=True)
    descripcion = models.TextField(blank=True, null=True)
    plataforma = models.ForeignKey(
        'api.Plataforma',
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='juegos'
    )
    existencias = models.IntegerField(default=0)

    class Meta:
        db_table = 'juegos'
        verbose_name = 'Juego'
        verbose_name_plural = 'Juegos'

    def registrar_existencia(self):
        self.existencias += 1
        self.save()

    def __str__(self):
        return self.nombre
