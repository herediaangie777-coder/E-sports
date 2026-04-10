from django.db import models

ESTADO_CHOICES = [
    ('programada', 'Programada'),
    ('en_curso', 'En Curso'),
    ('cancelada', 'Cancelada'),
    ('cerrada', 'Cerrada'),
]

class Sesion(models.Model):
    equipo = models.ForeignKey(
        'api.Equipo',
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='sesiones'
    )
    consola = models.ForeignKey(
        'api.Consola',
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='sesiones'
    )
    estado = models.CharField(max_length=20, choices=ESTADO_CHOICES, default='programada')
    hora_inicio = models.DateTimeField(null=True, blank=True)
    hora_fin = models.DateTimeField(null=True, blank=True)
    motivo_cancelacion = models.TextField(blank=True, null=True)
    puntos_experiencia = models.IntegerField(default=0)

    class Meta:
        db_table = 'sesiones'
        verbose_name = 'Sesión'
        verbose_name_plural = 'Sesiones'

    def iniciar_sesion(self):
        from django.utils import timezone
        self.estado = 'en_curso'
        self.hora_inicio = timezone.now()
        self.save()

    def cancelar_sesion(self, motivo):
        self.estado = 'cancelada'
        self.motivo_cancelacion = motivo
        self.save()

    def cerrar_sesion(self):
        from django.utils import timezone
        self.estado = 'cerrada'
        self.hora_fin = timezone.now()
        self.puntos_experiencia = 50
        self.save()

    def __str__(self):
        return f"Sesión {self.id} - {self.estado}"
