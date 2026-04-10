from rest_framework import viewsets
from ..models import Consola
from ..serializers import ConsolaSerializer

class ConsolaViewSet(viewsets.ModelViewSet):
    queryset = Consola.objects.all()
    serializer_class = ConsolaSerializer
