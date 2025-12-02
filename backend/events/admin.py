
from django.contrib import admin
from .models import Event

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = [
        'name',
        'start_datetime',
        'end_datetime',
        'location_type',
        'created_at'
    ]
    list_filter = ['location_type', 'start_datetime']
    search_fields = ['name', 'description']
    ordering = ['start_datetime']