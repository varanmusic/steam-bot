"""
Views for Customer model.
"""

from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend

from .models import Customer
from .serializers import CustomerSerializer


class CustomerViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Customer model.
    """
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer
    permission_classes = []  # Allow unauthenticated access
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'country', 'city']
    search_fields = ['name', 'email', 'phone', 'company']
    ordering_fields = ['name', 'registration_date', 'last_contact_date']
    ordering = ['-registration_date']
    
    @action(detail=True, methods=['patch'])
    def update_status(self, request, pk=None):
        """Update customer status."""
        customer = self.get_object()
        new_status = request.data.get('status')
        
        if new_status not in dict(Customer.STATUS_CHOICES):
            return Response(
                {'error': 'وضعیت نامعتبر است'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        customer.status = new_status
        customer.save()
        return Response(
            {'message': 'وضعیت مشتری به‌روزرسانی شد'},
            status=status.HTTP_200_OK
        )
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get customer statistics."""
        total = Customer.objects.count()
        active = Customer.objects.filter(status='active').count()
        inactive = Customer.objects.filter(status='inactive').count()
        
        return Response({
            'total': total,
            'active': active,
            'inactive': inactive,
            'blocked': Customer.objects.filter(status='blocked').count(),
            'suspended': Customer.objects.filter(status='suspended').count(),
        })
