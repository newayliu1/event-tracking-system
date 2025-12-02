import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DeleteConfirmation from './DeleteConfirmation';
import { Event } from '../types/event';

describe('DeleteConfirmation', () => {
  const mockOnConfirm = jest.fn();
  const mockOnCancel = jest.fn();

  const mockEvent: Event = {
    id: 1,
    name: 'Test Event',
    description: 'Test Description',
    start_datetime: '2025-12-10T10:00:00Z',
    end_datetime: '2025-12-10T12:00:00Z',
    location_type: 'physical',
    location_address: '123 Main St',
    videoconference_link: '',
    min_attendees: null,
    max_attendees: null,
    location_additional_info: '',
    preparation_info: '',
    created_at: '2025-12-01T00:00:00Z',
    updated_at: '2025-12-01T00:00:00Z',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders dialog with title', () => {
    render(
      <DeleteConfirmation
        event={mockEvent}
        onConfirm={mockOnConfirm}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByText(/Confirm Delete/i)).toBeInTheDocument();
  });

  test('displays event name in confirmation message', () => {
    const eventWithName: Event = {
      ...mockEvent,
      name: 'Tech Conference 2025',
    };

    render(
      <DeleteConfirmation
        event={eventWithName}
        onConfirm={mockOnConfirm}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByText(/Tech Conference 2025/i)).toBeInTheDocument();
  });

  test('calls onConfirm when delete button is clicked', () => {
    render(
      <DeleteConfirmation
        event={mockEvent}
        onConfirm={mockOnConfirm}
        onCancel={mockOnCancel}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    expect(mockOnConfirm).toHaveBeenCalledTimes(1);
    expect(mockOnCancel).not.toHaveBeenCalled();
  });

  test('calls onCancel when cancel button is clicked', () => {
    render(
      <DeleteConfirmation
        event={mockEvent}
        onConfirm={mockOnConfirm}
        onCancel={mockOnCancel}
      />
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalledTimes(1);
    expect(mockOnConfirm).not.toHaveBeenCalled();
  });

  test('displays warning message', () => {
    render(
      <DeleteConfirmation
        event={mockEvent}
        onConfirm={mockOnConfirm}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByText(/cannot be undone/i)).toBeInTheDocument();
  });
});
