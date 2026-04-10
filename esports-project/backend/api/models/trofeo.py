from django.db import models

class Trofeo(models.Model):
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)
    puntos = models.IntegerField(default=0)
    usuario = models.ForeignKey(
        'api.Usuario',
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='trofeos'
    )
    fecha_otorgado = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'trofeos'
        verbose_name = 'Trofeo'
        verbose_name_plural = 'Trofeos'

    def __str__(self):
        return self.nombre
