"""
Views for Message models.
"""

from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend

from .models import Message, MessageTemplate
from .serializers import MessageSerializer, MessageTemplateSerializer


class MessageViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Message model.
    """
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['message_type', 'status', 'customer']
    search_fields = ['subject', 'content', 'customer__name']
    ordering_fields = ['created_at', 'scheduled_at', 'sent_at']
    ordering = ['-created_at']
    
    def perform_create(self, serializer):
        """Create message with current user as sender."""
        serializer.save(sent_by=self.request.user)
    
    @action(detail=True, methods=['post'])
    def send(self, request, pk=None):
        """Send a message."""
        message = self.get_object()
        
        if message.status == 'sent':
            return Response(
                {'error': 'این پیام قبلاً ارسال شده است'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Here you would integrate with your messaging service
        # For now, just update the status
        message.status = 'sent'
        from django.utils import timezone
        message.sent_at = timezone.now()
        message.save()
        
        return Response(
            {'message': 'پیام با موفقیت ارسال شد'},
            status=status.HTTP_200_OK
        )


class MessageTemplateViewSet(viewsets.ModelViewSet):
    """
    ViewSet for MessageTemplate model.
    """
    queryset = MessageTemplate.objects.all()
    serializer_class = MessageTemplateSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'content']
    ordering_fields = ['name', 'created_at']
    ordering = ['name']
