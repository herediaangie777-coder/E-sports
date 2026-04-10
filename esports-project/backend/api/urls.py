from rest_framework.routers import DefaultRouter
from .views import PlataformaViewSet, JuegoViewSet, EquipoViewSet

router = DefaultRouter()
router.register(r'plataformas', PlataformaViewSet, basename='plataforma')
router.register(r'juegos', JuegoViewSet, basename='juego')
router.register(r'equipos', EquipoViewSet, basename='equipo')

urlpatterns = router.urls
