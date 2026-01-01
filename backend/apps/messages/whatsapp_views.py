"""
WhatsApp Web Connection Views - Proxy to Node.js WhatsApp Service
"""

import requests
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.conf import settings

# WhatsApp Service URL
WHATSAPP_SERVICE_URL = getattr(settings, 'WHATSAPP_SERVICE_URL', 'http://localhost:3001')

class WhatsAppConnectionViewSet(viewsets.ViewSet):
    """
    ViewSet for managing WhatsApp Web connections
    Proxies requests to Node.js WhatsApp service
    """
    permission_classes = []  # Allow unauthenticated access
    
    def _proxy_request(self, method, endpoint, data=None):
        """Proxy request to WhatsApp service"""
        try:
            url = f"{WHATSAPP_SERVICE_URL}{endpoint}"
            if method == 'GET':
                response = requests.get(url, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, timeout=10)
            else:
                return Response(
                    {'error': 'Method not supported'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            response.raise_for_status()
            return response.json()
        except requests.exceptions.ConnectionError:
            return {
                'error': 'سرویس واتساپ در دسترس نیست. لطفاً مطمئن شوید سرویس Node.js در حال اجرا است.'
            }
        except requests.exceptions.Timeout:
            return {
                'error': 'زمان اتصال به سرویس واتساپ به پایان رسید'
            }
        except requests.exceptions.RequestException as e:
            return {
                'error': f'خطا در ارتباط با سرویس واتساپ: {str(e)}'
            }
    
    @action(detail=False, methods=['get'])
    def status(self, request):
        """Get current WhatsApp connection status"""
        result = self._proxy_request('GET', '/api/status')
        if 'error' in result:
            return Response(result, status=status.HTTP_503_SERVICE_UNAVAILABLE)
        return Response(result)
    
    @action(detail=False, methods=['post'])
    def initialize(self, request):
        """Initialize WhatsApp Web connection - generates real QR code"""
        result = self._proxy_request('POST', '/api/initialize')
        if 'error' in result:
            return Response(result, status=status.HTTP_503_SERVICE_UNAVAILABLE)
        return Response(result)
    
    @action(detail=False, methods=['post'])
    def connect(self, request):
        """Connect WhatsApp Web using QR Code"""
        method = request.data.get('method', 'qr')
        result = self._proxy_request('POST', '/api/connect', request.data)
        if 'error' in result:
            return Response(result, status=status.HTTP_400_BAD_REQUEST)
        return Response(result)
    
    @action(detail=False, methods=['post'])
    def disconnect(self, request):
        """Disconnect WhatsApp Web"""
        result = self._proxy_request('POST', '/api/disconnect')
        if 'error' in result:
            return Response(result, status=status.HTTP_503_SERVICE_UNAVAILABLE)
        return Response(result)
    
    @action(detail=False, methods=['get'])
    def qr_code(self, request):
        """Get current QR Code"""
        result = self._proxy_request('GET', '/api/qr-code')
        if 'error' in result:
            return Response(result, status=status.HTTP_404_NOT_FOUND)
        return Response(result)
    
    @action(detail=False, methods=['post'])
    def test_connection(self, request):
        """Test WhatsApp connection"""
        result = self._proxy_request('POST', '/api/test')
        if 'error' in result:
            return Response(result, status=status.HTTP_400_BAD_REQUEST)
        return Response(result)
    
    @action(detail=False, methods=['get'])
    def chats(self, request):
        """Get WhatsApp chats"""
        result = self._proxy_request('GET', '/api/chats')
        if 'error' in result:
            return Response(result, status=status.HTTP_503_SERVICE_UNAVAILABLE)
        return Response(result)
    
    @action(detail=False, methods=['post'])
    def send_message(self, request):
        """Send WhatsApp message"""
        result = self._proxy_request('POST', '/api/send-message', request.data)
        if 'error' in result:
            return Response(result, status=status.HTTP_400_BAD_REQUEST)
        return Response(result)

