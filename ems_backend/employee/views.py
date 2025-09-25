from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token

from rest_framework import generics
from .models import Department, Employee
from .serializers import DepartmentSerializer, EmployeeSerializer


# ----------------------
#  Authentication APIs
# ----------------------

class RegisterView(APIView):
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        if User.objects.filter(username=username).exists():
            return Response({'error': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)

        user = User.objects.create_user(username=username, password=password)
        return Response({'message': 'User created successfully'}, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(username=username, password=password)
        if user:
            token, _ = Token.objects.get_or_create(user=user)
            return Response({'token': token.key}, status=status.HTTP_200_OK)

        return Response({'error': 'Invalid username or password'}, status=status.HTTP_401_UNAUTHORIZED)


# ---------------------
# Department APIs
# ---------------------

class DepartmentListCreateView(generics.ListCreateAPIView):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer


class DepartmentRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer


# ---------------------
#  Employee APIs
# ---------------------

class EmployeeListCreateView(generics.ListCreateAPIView):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer


class EmployeeRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer

class DashboardAPIView(APIView):
    def get(self, request):
        total_employees = Employee.objects.count()
        total_departments = Department.objects.count()
        recent_employees = Employee.objects.order_by('-id')[:5]
        serialized_recent_employees = EmployeeSerializer(recent_employees, many=True).data
        
        print("DEBUG:", total_employees, total_departments)

        return Response({
            'total_employees': total_employees,
            'total_departments': total_departments,
            'recent_employees': serialized_recent_employees
        })
