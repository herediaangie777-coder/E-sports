# ORDEN CRÍTICO: primero los que no dependen de nada,
# luego los que tienen FK a los anteriores.
from .plataforma import Plataforma
from .trofeo import Trofeo
from .consola import Consola
from .control import Control
from .juego import Juego
from .equipo import Equipo
from .usuario import Usuario
from .sesion import Sesion

__all__ = [
    'Plataforma', 'Trofeo', 'Consola', 'Control',
    'Juego', 'Equipo', 'Usuario', 'Sesion'
]
