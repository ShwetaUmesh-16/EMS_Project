from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse
from employee.views import RegisterView, DashboardAPIView

urlpatterns = [
    path('', lambda request: HttpResponse("Welcome to EMS Backend 👋")),
    path('admin/', admin.site.urls),
    path('api/', include('employee.urls')),
    path('api/register/', RegisterView.as_view(), name='register'),
    path('api/dashboard/', DashboardAPIView.as_view(), name='dashboard'),
]
