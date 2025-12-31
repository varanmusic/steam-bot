"""
Serializers for Customer model.
"""

from rest_framework import serializers
from .models import Customer


class CustomerSerializer(serializers.ModelSerializer):
    """
    Serializer for Customer model.
    """
    class Meta:
        model = Customer
        fields = [
            'id', 'name', 'email', 'phone', 'mobile', 'company', 'address',
            'city', 'country', 'postal_code', 'status', 'registration_date',
            'last_contact_date', 'description', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'registration_date', 'created_at', 'updated_at']
