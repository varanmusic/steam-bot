"""
Views for Report model.
"""

from datetime import datetime
from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Count, Sum
from apps.customers.models import Customer
from apps.orders.models import Order

from .models import Report
from .serializers import ReportSerializer


class ReportViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Report model.
    """
    queryset = Report.objects.all()
    serializer_class = ReportSerializer
    permission_classes = []  # Allow unauthenticated access
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['report_type', 'created_by']
    search_fields = ['title', 'description']
    ordering_fields = ['created_at']
    ordering = ['-created_at']
    
    def perform_create(self, serializer):
        """Create report with current user as creator."""
        # Allow creating reports without authentication
        if self.request.user and self.request.user.is_authenticated:
            serializer.save(created_by=self.request.user)
        else:
            serializer.save()
    
    @action(detail=False, methods=['get'])
    def customer_summary(self, request):
        """Generate customer summary report."""
        total_customers = Customer.objects.count()
        active_customers = Customer.objects.filter(status='active').count()
        inactive_customers = Customer.objects.filter(status='inactive').count()
        
        data = {
            'total': total_customers,
            'active': active_customers,
            'inactive': inactive_customers,
            'blocked': Customer.objects.filter(status='blocked').count(),
            'suspended': Customer.objects.filter(status='suspended').count(),
        }
        
        return Response({
            'report_type': 'customer_summary',
            'data': data,
            'generated_at': str(datetime.now()),
        })
    
    @action(detail=False, methods=['get'])
    def order_summary(self, request):
        """Generate order summary report."""
        total_orders = Order.objects.count()
        completed_orders = Order.objects.filter(status='completed').count()
        pending_orders = Order.objects.filter(status='pending').count()
        total_amount = Order.objects.aggregate(Sum('amount'))['amount__sum'] or 0
        
        data = {
            'total': total_orders,
            'completed': completed_orders,
            'pending': pending_orders,
            'processing': Order.objects.filter(status='processing').count(),
            'cancelled': Order.objects.filter(status='cancelled').count(),
            'failed': Order.objects.filter(status='failed').count(),
            'total_amount': str(total_amount),
        }
        
        return Response({
            'report_type': 'order_summary',
            'data': data,
            'generated_at': str(datetime.now()),
        })
