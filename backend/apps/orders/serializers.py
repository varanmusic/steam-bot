"""
Serializers for Order model.
"""

from rest_framework import serializers
from .models import Order
from apps.customers.serializers import CustomerSerializer


class OrderSerializer(serializers.ModelSerializer):
    """
    Serializer for Order model.
    """
    customer_name = serializers.CharField(source='customer.name', read_only=True)
    assigned_to_name = serializers.CharField(source='assigned_to.get_full_name', read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'order_number', 'customer', 'customer_name', 'assigned_to',
            'assigned_to_name', 'title', 'description', 'status', 'priority',
            'amount', 'due_date', 'created_at', 'updated_at', 'completed_at'
        ]
        read_only_fields = ['id', 'order_number', 'created_at', 'updated_at']
