from django.db import models
from django.core.validators import MinValueValidator
from django.core.exceptions import ValidationError

class Event(models.Model):
    LOCATION_TYPE_CHOICES = [
        ('physical', 'Physical Location'),
        ('online', 'Online'),
        ('hybrid', 'Hybrid'),
    ]
    
    # Required fields
    name = models.CharField(max_length=200)
    description = models.TextField()
    start_datetime = models.DateTimeField()
    end_datetime = models.DateTimeField()
    location_type = models.CharField(
        max_length=20,
        choices=LOCATION_TYPE_CHOICES,
        default='physical'
    )
    
    # Location fields (at least one required based on type)
    location_address = models.CharField(max_length=500, blank=True)
    videoconference_link = models.URLField(blank=True)
    
    # Optional fields
    min_attendees = models.IntegerField(
        null=True,
        blank=True,
        validators=[MinValueValidator(1)]
    )
    max_attendees = models.IntegerField(
        null=True,
        blank=True,
        validators=[MinValueValidator(1)]
    )
    location_additional_info = models.TextField(blank=True)
    preparation_info = models.TextField(blank=True)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['start_datetime']
        
    def __str__(self):
        return self.name
    
    def clean(self):
        """Validate model data"""
        # End datetime must be after start datetime
        if self.start_datetime and self.end_datetime:
            if self.end_datetime <= self.start_datetime:
                raise ValidationError('End date/time must be after start date/time.')
        
        # Min attendees must be less than max attendees
        if self.min_attendees and self.max_attendees:
            if self.min_attendees > self.max_attendees:
                raise ValidationError('Minimum attendees cannot exceed maximum attendees.')
        
        # Validate location requirements
        if self.location_type == 'physical' and not self.location_address:
            raise ValidationError('Physical events must have a location address.')
        if self.location_type == 'online' and not self.videoconference_link:
            raise ValidationError('Online events must have a videoconference link.')
    
    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)