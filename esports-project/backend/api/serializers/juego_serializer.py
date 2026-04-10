from rest_framework import serializers
from ..models import Juego

class JuegoSerializer(serializers.ModelSerializer):
    plataforma_nombre = serializers.SerializerMethodField()
    
    class Meta:
        model = Juego
        fields = '__all__'
    
    def get_plataforma_nombre(self, obj):
        return obj.plataforma.nombre if obj.plataforma else None
