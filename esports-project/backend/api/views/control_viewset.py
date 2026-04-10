from rest_framework import viewsets
from ..models import Control
from ..serializers import ControlSerializer

class ControlViewSet(viewsets.ModelViewSet):
    queryset = Control.objects.all()
    serializer_class = ControlSerializer
