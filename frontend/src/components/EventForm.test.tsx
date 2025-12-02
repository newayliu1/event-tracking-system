import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import EventForm from './EventForm';

describe('EventForm', () => {
  const mockOnSubmit = jest.fn();
  const mockOnCancel = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders create event form', () => {
    render(<EventForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    expect(screen.getByText('Create New Event')).toBeInTheDocument();
  });

  test('renders edit event form when event is provided', () => {
    const mockEvent = {
      id: 1,
      name: 'Test Event',
      description: 'Test Description',
      start_datetime: '2025-12-10T10:00:00Z',
      end_datetime: '2025-12-10T12:00:00Z',
      location_type: 'physical' as const,
      location_address: '123 Main St',
      videoconference_link: '',
      min_attendees: null,
      max_attendees: null,
      location_additional_info: '',
      preparation_info: '',
      created_at: '2025-12-01T00:00:00Z',
      updated_at: '2025-12-01T00:00:00Z',
    };

    render(<EventForm event={mockEvent} onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    expect(screen.getByText('Edit Event')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Test Event')).toBeInTheDocument();
  });

  test('calls onCancel when cancel button is clicked', () => {
    render(<EventForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalledTimes(1);
  });
});
