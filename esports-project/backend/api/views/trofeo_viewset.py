from rest_framework import viewsets
from ..models import Trofeo
from ..serializers import TrofeoSerializer

class TrofeoViewSet(viewsets.ModelViewSet):
    queryset = Trofeo.objects.all()
    serializer_class = TrofeoSerializer
