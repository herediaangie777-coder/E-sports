from rest_framework import serializers
from ..models import Consola

class ConsolaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Consola
        fields = '__all__'
