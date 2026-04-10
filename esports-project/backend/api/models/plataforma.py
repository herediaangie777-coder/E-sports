from django.db import models

class Plataforma(models.Model):
    nombre = models.CharField(max_length=100)
    descripcion = models.CharField(max_length=255, blank=True, null=True)
    fabricante = models.CharField(max_length=100, blank=True, null=True)
    anio_lanzamiento = models.IntegerField(blank=True, null=True)

    class Meta:
        db_table = 'plataformas'
        verbose_name = 'Plataforma'
        verbose_name_plural = 'Plataformas'

    def __str__(self):
        return self.nombre
