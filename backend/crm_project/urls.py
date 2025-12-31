"""
URL configuration for crm_project.
"""

from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse
from rest_framework import routers
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from apps.users.views import UserViewSet, LoginView, LogoutView, RegisterView
from apps.customers.views import CustomerViewSet
from apps.orders.views import OrderViewSet
from apps.reports.views import ReportViewSet

# API Root View
def api_root(request):
    return JsonResponse({
        'message': 'سیستم مدیریت ارتباط با مشتریان - CRM System',
        'version': '1.0.0',
        'api_endpoints': {
            'users': '/api/v1/users/',
            'customers': '/api/v1/customers/',
            'orders': '/api/v1/orders/',
            'reports': '/api/v1/reports/',
            'auth_login': '/api/v1/auth/login/',
            'auth_register': '/api/v1/auth/register/',
            'auth_logout': '/api/v1/auth/logout/',
            'auth_token': '/api/v1/auth/token/',
            'admin': '/admin/',
        },
        'frontend': 'http://localhost:3000'
    })

# API V1 Root View
def api_v1_root(request):
    return JsonResponse({
        'message': 'CRM System API v1.0.0',
        'endpoints': {
            'users': '/api/v1/users/',
            'customers': '/api/v1/customers/',
            'orders': '/api/v1/orders/',
            'reports': '/api/v1/reports/',
        },
        'authentication': {
            'login': 'POST /api/v1/auth/login/',
            'register': 'POST /api/v1/auth/register/',
            'token': 'POST /api/v1/auth/token/',
            'logout': 'POST /api/v1/auth/logout/',
        },
        'docs': '/admin/'
    })

# Create a router and register viewsets
router = routers.DefaultRouter()
router.register(r'users', UserViewSet, basename='user')
router.register(r'customers', CustomerViewSet, basename='customer')
router.register(r'orders', OrderViewSet, basename='order')
router.register(r'reports', ReportViewSet, basename='report')

urlpatterns = [
    # Root API
    path('', api_root, name='api_root'),
    
    # Admin panel
    path('admin/', admin.site.urls),
    
    # API v1 root
    path('api/v1/', api_v1_root, name='api_v1_root'),
    
    # API endpoints
    path('api/v1/users/', UserViewSet.as_view({'get': 'list', 'post': 'create'}), name='user-list'),
    path('api/v1/customers/', CustomerViewSet.as_view({'get': 'list', 'post': 'create'}), name='customer-list'),
    path('api/v1/orders/', OrderViewSet.as_view({'get': 'list', 'post': 'create'}), name='order-list'),
    path('api/v1/reports/', ReportViewSet.as_view({'get': 'list', 'post': 'create'}), name='report-list'),
    
    # Authentication
    path('api/v1/auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/v1/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/v1/auth/login/', LoginView.as_view({'post': 'login'}), name='login'),
    path('api/v1/auth/logout/', LogoutView.as_view({'post': 'logout'}), name='logout'),
    path('api/v1/auth/register/', RegisterView.as_view({'post': 'register'}), name='register'),
    
    # Authentication API
    path('api-auth/', include('rest_framework.urls')),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

# Custom admin site title
admin.site.site_header = "سیستم مدیریت ارتباط با مشتریان"
admin.site.site_title = "CRM"
admin.site.index_title = "خوش‌آمدید"
