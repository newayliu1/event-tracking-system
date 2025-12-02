from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Event
from .serializers import EventSerializer

class EventViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Event CRUD operations
    
    Provides:
    - list: GET /api/events/
    - create: POST /api/events/
    - retrieve: GET /api/events/{id}/
    - update: PUT /api/events/{id}/
    - partial_update: PATCH /api/events/{id}/
    - destroy: DELETE /api/events/{id}/
    """
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    
    def create(self, request, *args, **kwargs):
        """Create a new event"""
        serializer = self.get_serializer(data=request.data)
        try:
            serializer.is_valid(raise_exception=True)
            self.perform_create(serializer)
            headers = self.get_success_headers(serializer.data)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED,
                headers=headers
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    def update(self, request, *args, **kwargs):
        """Update an event"""
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(
            instance,
            data=request.data,
            partial=partial
        )
        try:
            serializer.is_valid(raise_exception=True)
            self.perform_update(serializer)
            return Response(serializer.data)
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    def destroy(self, request, *args, **kwargs):
        """Delete an event"""
        instance = self.get_object()
        self.perform_destroy(instance)
        return Response(
            {'message': 'Event deleted successfully'},
            status=status.HTTP_204_NO_CONTENT
        )
    
    @action(detail=False, methods=['get'])
    def upcoming(self, request):
        """Get upcoming events"""
        from django.utils import timezone
        upcoming_events = Event.objects.filter(
            start_datetime__gte=timezone.now()
        )
        serializer = self.get_serializer(upcoming_events, many=True)
        return Response(serializer.data)