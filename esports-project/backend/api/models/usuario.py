from django.db import models

ROL_CHOICES = [
    ('atleta', 'Atleta'),
    ('arbitro', 'Árbitro'),
    ('administrativo', 'Administrativo'),
    ('proveedor', 'Proveedor'),
]

class Usuario(models.Model):
    nombre = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    rol = models.CharField(max_length=20, choices=ROL_CHOICES, default='atleta')
    equipo = models.ForeignKey(
        'api.Equipo',
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='miembros'
    )
    puntos_totales = models.IntegerField(default=0)
    fecha_registro = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'usuarios'
        verbose_name = 'Usuario'
        verbose_name_plural = 'Usuarios'

    def asignar_trofeo(self, trofeo):
        trofeo.usuario = self
        trofeo.save()
        self.puntos_totales += trofeo.puntos
        self.save()

    def __str__(self):
        return f"{self.nombre} ({self.rol})"
