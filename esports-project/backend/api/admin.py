from django.contrib import admin
from .models import (Plataforma, Juego, Equipo, Usuario,
                     Trofeo, Consola, Control, Sesion)

admin.site.register(Plataforma)
admin.site.register(Juego)
admin.site.register(Equipo)
admin.site.register(Usuario)
admin.site.register(Trofeo)
admin.site.register(Consola)
admin.site.register(Control)
admin.site.register(Sesion)
