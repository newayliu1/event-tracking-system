from rest_framework import serializers
from .models import Event
from django.utils import timezone

class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = [
            'id',
            'name',
            'description',
            'start_datetime',
            'end_datetime',
            'location_type',
            'location_address',
            'videoconference_link',
            'min_attendees',
            'max_attendees',
            'location_additional_info',
            'preparation_info',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
    
    def validate(self, data):
        """
        Check that end_datetime is after start_datetime
        """
        if 'start_datetime' in data and 'end_datetime' in data:
            if data['end_datetime'] <= data['start_datetime']:
                raise serializers.ValidationError(
                    "End date/time must be after start date/time."
                )
        
        # Validate min/max attendees
        if 'min_attendees' in data and 'max_attendees' in data:
            if data['min_attendees'] and data['max_attendees']:
                if data['min_attendees'] > data['max_attendees']:
                    raise serializers.ValidationError(
                        "Minimum attendees cannot exceed maximum attendees."
                    )
        
        # Validate location requirements
        location_type = data.get('location_type', 'physical')
        if location_type == 'physical' and not data.get('location_address'):
            raise serializers.ValidationError(
                "Physical events must have a location address."
            )
        if location_type == 'online' and not data.get('videoconference_link'):
            raise serializers.ValidationError(
                "Online events must have a videoconference link."
            )
        
        return data