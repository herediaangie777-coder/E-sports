from django.db import models

NIVEL_CHOICES = [
    ('principiante', 'Principiante'),
    ('intermedio', 'Intermedio'),
    ('avanzado', 'Avanzado'),
    ('pro', 'Pro'),
]

class Equipo(models.Model):
    nombre = models.CharField(max_length=100)
    nivel = models.CharField(max_length=20, choices=NIVEL_CHOICES, default='principiante')
    puntos_totales = models.IntegerField(default=0)
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'equipos'
        verbose_name = 'Equipo'
        verbose_name_plural = 'Equipos'

    def calcular_nivel(self):
        total = sum(u.puntos_totales for u in self.miembros.all())
        self.puntos_totales = total
        if total >= 1000:
            self.nivel = 'pro'
        elif total >= 500:
            self.nivel = 'avanzado'
        elif total >= 100:
            self.nivel = 'intermedio'
        else:
            self.nivel = 'principiante'
        self.save()

    def asignar_atleta(self, usuario):
        usuario.equipo = self
        usuario.save()

    def __str__(self):
        return self.nombre
