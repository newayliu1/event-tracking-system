from django.test import TestCase
from django.utils import timezone
from django.core.exceptions import ValidationError
from rest_framework.test import APITestCase
from rest_framework import status
from datetime import timedelta
from .models import Event
from .serializers import EventSerializer


class EventModelTestCase(TestCase):
    """Test cases for Event model"""

    def setUp(self):
        """Set up test data"""
        self.start_time = timezone.now() + timedelta(days=1)
        self.end_time = self.start_time + timedelta(hours=2)

    def test_create_physical_event(self):
        """Test creating a physical event"""
        event = Event.objects.create(
            name="Tech Conference",
            description="Annual tech conference",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="physical",
            location_address="123 Main St, City, State"
        )
        self.assertEqual(event.name, "Tech Conference")
        self.assertEqual(event.location_type, "physical")
        self.assertIsNotNone(event.created_at)
        self.assertIsNotNone(event.updated_at)

    def test_create_online_event(self):
        """Test creating an online event"""
        event = Event.objects.create(
            name="Webinar",
            description="Online webinar",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="online",
            videoconference_link="https://zoom.us/j/123456789"
        )
        self.assertEqual(event.location_type, "online")
        self.assertIn("zoom.us", event.videoconference_link)

    def test_create_hybrid_event(self):
        """Test creating a hybrid event"""
        event = Event.objects.create(
            name="Hybrid Workshop",
            description="Both online and physical",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="hybrid",
            location_address="456 Oak Ave",
            videoconference_link="https://meet.google.com/abc-defg-hij"
        )
        self.assertEqual(event.location_type, "hybrid")
        self.assertIsNotNone(event.location_address)
        self.assertIsNotNone(event.videoconference_link)

    def test_end_datetime_validation(self):
        """Test that end_datetime must be after start_datetime"""
        with self.assertRaises(ValidationError):
            event = Event(
                name="Invalid Event",
                description="End time before start time",
                start_datetime=self.end_time,
                end_datetime=self.start_time,
                location_type="physical",
                location_address="123 Main St"
            )
            event.save()

    def test_min_max_attendees_validation(self):
        """Test that min_attendees cannot exceed max_attendees"""
        with self.assertRaises(ValidationError):
            event = Event(
                name="Invalid Attendees",
                description="Min > Max",
                start_datetime=self.start_time,
                end_datetime=self.end_time,
                location_type="physical",
                location_address="123 Main St",
                min_attendees=100,
                max_attendees=50
            )
            event.save()

    def test_physical_event_requires_address(self):
        """Test that physical events require a location address"""
        with self.assertRaises(ValidationError):
            event = Event(
                name="No Address",
                description="Physical event without address",
                start_datetime=self.start_time,
                end_datetime=self.end_time,
                location_type="physical"
            )
            event.save()

    def test_online_event_requires_link(self):
        """Test that online events require a videoconference link"""
        with self.assertRaises(ValidationError):
            event = Event(
                name="No Link",
                description="Online event without link",
                start_datetime=self.start_time,
                end_datetime=self.end_time,
                location_type="online"
            )
            event.save()

    def test_event_ordering(self):
        """Test that events are ordered by start_datetime"""
        event1 = Event.objects.create(
            name="Later Event",
            description="Starts later",
            start_datetime=self.start_time + timedelta(days=2),
            end_datetime=self.end_time + timedelta(days=2),
            location_type="physical",
            location_address="123 Main St"
        )
        event2 = Event.objects.create(
            name="Earlier Event",
            description="Starts earlier",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="physical",
            location_address="456 Oak Ave"
        )
        events = Event.objects.all()
        self.assertEqual(events[0].name, "Earlier Event")
        self.assertEqual(events[1].name, "Later Event")


class EventAPITestCase(APITestCase):
    """Test cases for Event API endpoints"""

    def setUp(self):
        """Set up test data"""
        self.start_time = timezone.now() + timedelta(days=1)
        self.end_time = self.start_time + timedelta(hours=2)

        self.event_data = {
            "name": "Test Event",
            "description": "Test description",
            "start_datetime": self.start_time.isoformat(),
            "end_datetime": self.end_time.isoformat(),
            "location_type": "physical",
            "location_address": "123 Test St"
        }

    def test_create_event_api(self):
        """Test creating an event via API"""
        response = self.client.post('/api/events/', self.event_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Event.objects.count(), 1)
        self.assertEqual(Event.objects.get().name, "Test Event")

    def test_list_events_api(self):
        """Test listing events via API"""
        Event.objects.create(
            name="Event 1",
            description="Description 1",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="physical",
            location_address="123 Main St"
        )
        response = self.client.get('/api/events/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_retrieve_event_api(self):
        """Test retrieving a single event via API"""
        event = Event.objects.create(
            name="Event 1",
            description="Description 1",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="physical",
            location_address="123 Main St"
        )
        response = self.client.get(f'/api/events/{event.id}/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], "Event 1")

    def test_update_event_api(self):
        """Test updating an event via API"""
        event = Event.objects.create(
            name="Original Name",
            description="Original description",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="physical",
            location_address="123 Main St"
        )
        updated_data = {
            "name": "Updated Name",
            "description": "Updated description",
            "start_datetime": self.start_time.isoformat(),
            "end_datetime": self.end_time.isoformat(),
            "location_type": "physical",
            "location_address": "456 Oak Ave"
        }
        response = self.client.put(f'/api/events/{event.id}/', updated_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        event.refresh_from_db()
        self.assertEqual(event.name, "Updated Name")
        self.assertEqual(event.location_address, "456 Oak Ave")

    def test_delete_event_api(self):
        """Test deleting an event via API"""
        event = Event.objects.create(
            name="Event to Delete",
            description="Will be deleted",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="physical",
            location_address="123 Main St"
        )
        response = self.client.delete(f'/api/events/{event.id}/')
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(Event.objects.count(), 0)

    def test_create_event_validation_error(self):
        """Test API validation for invalid event data"""
        invalid_data = {
            "name": "Invalid Event",
            "description": "End before start",
            "start_datetime": self.end_time.isoformat(),
            "end_datetime": self.start_time.isoformat(),
            "location_type": "physical",
            "location_address": "123 Test St"
        }
        response = self.client.post('/api/events/', invalid_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_upcoming_events_api(self):
        """Test upcoming events custom endpoint"""
        # Create a past event
        past_event = Event.objects.create(
            name="Past Event",
            description="Already happened",
            start_datetime=timezone.now() - timedelta(days=2),
            end_datetime=timezone.now() - timedelta(days=1),
            location_type="physical",
            location_address="123 Main St"
        )
        # Create an upcoming event
        upcoming_event = Event.objects.create(
            name="Upcoming Event",
            description="Will happen",
            start_datetime=self.start_time,
            end_datetime=self.end_time,
            location_type="physical",
            location_address="456 Oak Ave"
        )
        response = self.client.get('/api/events/upcoming/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], "Upcoming Event")


class EventSerializerTestCase(TestCase):
    """Test cases for Event serializer"""

    def setUp(self):
        """Set up test data"""
        self.start_time = timezone.now() + timedelta(days=1)
        self.end_time = self.start_time + timedelta(hours=2)

    def test_serializer_valid_data(self):
        """Test serializer with valid data"""
        data = {
            "name": "Test Event",
            "description": "Test description",
            "start_datetime": self.start_time.isoformat(),
            "end_datetime": self.end_time.isoformat(),
            "location_type": "online",
            "videoconference_link": "https://zoom.us/j/123456789"
        }
        serializer = EventSerializer(data=data)
        self.assertTrue(serializer.is_valid())

    def test_serializer_invalid_datetime(self):
        """Test serializer with invalid datetime order"""
        data = {
            "name": "Test Event",
            "description": "Test description",
            "start_datetime": self.end_time.isoformat(),
            "end_datetime": self.start_time.isoformat(),
            "location_type": "physical",
            "location_address": "123 Main St"
        }
        serializer = EventSerializer(data=data)
        self.assertFalse(serializer.is_valid())

    def test_serializer_missing_required_field(self):
        """Test serializer with missing required field"""
        data = {
            "description": "Missing name field",
            "start_datetime": self.start_time.isoformat(),
            "end_datetime": self.end_time.isoformat(),
            "location_type": "physical",
            "location_address": "123 Main St"
        }
        serializer = EventSerializer(data=data)
        self.assertFalse(serializer.is_valid())
        self.assertIn('name', serializer.errors)
