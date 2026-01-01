"""
Views for Order model.
"""

from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend

from .models import Order
from .serializers import OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Order model.
    """
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = []  # Allow unauthenticated access
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'priority', 'customer']
    search_fields = ['order_number', 'title', 'customer__name']
    ordering_fields = ['created_at', 'due_date', 'priority']
    ordering = ['-created_at']
    
    @action(detail=True, methods=['patch'])
    def update_status(self, request, pk=None):
        """Update order status."""
        order = self.get_object()
        new_status = request.data.get('status')
        
        if new_status not in dict(Order.STATUS_CHOICES):
            return Response(
                {'error': 'وضعیت نامعتبر است'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        order.status = new_status
        if new_status == 'completed':
            from django.utils import timezone
            order.completed_at = timezone.now()
        order.save()
        return Response(
            {'message': 'وضعیت سفارش به‌روزرسانی شد'},
            status=status.HTTP_200_OK
        )
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get order statistics."""
        total = Order.objects.count()
        pending = Order.objects.filter(status='pending').count()
        processing = Order.objects.filter(status='processing').count()
        
        return Response({
            'total': total,
            'pending': pending,
            'processing': processing,
            'completed': Order.objects.filter(status='completed').count(),
            'cancelled': Order.objects.filter(status='cancelled').count(),
            'failed': Order.objects.filter(status='failed').count(),
        })
