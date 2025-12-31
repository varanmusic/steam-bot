"""
Serializers for Message models.
"""

from rest_framework import serializers
from .models import Message, MessageTemplate


class MessageSerializer(serializers.ModelSerializer):
    """
    Serializer for Message model.
    """
    customer_name = serializers.CharField(source='customer.name', read_only=True)
    sent_by_name = serializers.CharField(source='sent_by.get_full_name', read_only=True)
    
    class Meta:
        model = Message
        fields = [
            'id', 'customer', 'customer_name', 'message_type', 'subject',
            'content', 'status', 'sent_by', 'sent_by_name', 'scheduled_at',
            'sent_at', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'sent_at', 'created_at', 'updated_at']


class MessageTemplateSerializer(serializers.ModelSerializer):
    """
    Serializer for MessageTemplate model.
    """
    class Meta:
        model = MessageTemplate
        fields = [
            'id', 'name', 'template_type', 'subject', 'content', 'variables',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
