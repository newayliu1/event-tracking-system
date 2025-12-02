import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import EventCard from './EventCard';
import { Event } from '../types/event';

describe('EventCard', () => {
  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();
  const mockOnView = jest.fn();

  const mockEvent: Event = {
    id: 1,
    name: 'Tech Conference',
    description: 'Annual tech conference',
    start_datetime: '2025-12-10T10:00:00Z',
    end_datetime: '2025-12-10T12:00:00Z',
    location_type: 'physical',
    location_address: '123 Main St, City',
    videoconference_link: '',
    min_attendees: 10,
    max_attendees: 100,
    location_additional_info: 'Room 101',
    preparation_info: 'Bring laptop',
    created_at: '2025-12-01T00:00:00Z',
    updated_at: '2025-12-01T00:00:00Z',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders event card with event name', () => {
    render(<EventCard event={mockEvent} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />);
    expect(screen.getByText('Tech Conference')).toBeInTheDocument();
  });

  test('renders event description', () => {
    render(<EventCard event={mockEvent} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />);
    expect(screen.getByText('Annual tech conference')).toBeInTheDocument();
  });

  test('renders location address for physical events', () => {
    render(<EventCard event={mockEvent} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />);
    expect(screen.getByText(/123 Main St, City/i)).toBeInTheDocument();
  });

  test('renders video link for online events', () => {
    const onlineEvent: Event = {
      ...mockEvent,
      location_type: 'online',
      location_address: '',
      videoconference_link: 'https://zoom.us/j/123456789',
    };

    render(<EventCard event={onlineEvent} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />);
    expect(screen.getByText(/Join Meeting/i)).toBeInTheDocument();
  });

  test('renders both address and link for hybrid events', () => {
    const hybridEvent: Event = {
      ...mockEvent,
      location_type: 'hybrid',
      videoconference_link: 'https://meet.google.com/abc',
    };

    render(<EventCard event={hybridEvent} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />);
    expect(screen.getByText(/123 Main St, City/i)).toBeInTheDocument();
    expect(screen.getByText(/Join Meeting/i)).toBeInTheDocument();
  });

  test('renders attendee information when provided', () => {
    render(<EventCard event={mockEvent} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />);
    expect(screen.getByText(/10.*-.*100/)).toBeInTheDocument();
  });

  test('calls onEdit when edit button is clicked', () => {
    render(<EventCard event={mockEvent} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />);

    const editButton = screen.getByRole('button', { name: /edit/i });
    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledTimes(1);
    expect(mockOnEdit).toHaveBeenCalledWith(mockEvent);
  });

  test('calls onDelete when delete button is clicked', () => {
    render(<EventCard event={mockEvent} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />);

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledTimes(1);
    expect(mockOnDelete).toHaveBeenCalledWith(mockEvent);
  });

  test('does not render attendee info when not provided', () => {
    const eventWithoutAttendees: Event = {
      ...mockEvent,
      min_attendees: null,
      max_attendees: null,
    };

    const { container } = render(
      <EventCard event={eventWithoutAttendees} onEdit={mockOnEdit} onDelete={mockOnDelete} onView={mockOnView} />
    );

    // Check that attendees section is not rendered
    const attendeeText = container.textContent;
    expect(attendeeText).not.toMatch(/Attendees/i);
  });
});
