import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, Button, AppBar, Toolbar, Alert, IconButton, CssBaseline, ThemeProvider } from '@mui/material';
import { Add, Close } from '@mui/icons-material';
import EventList from './components/EventList';
import EventForm from './components/EventForm';
import DeleteConfirmation from './components/DeleteConfirmation';
import { eventAPI } from './services/api';
import { Event, EventCreatePayload } from './types/event';
import { AxiosError } from 'axios';
import { theme } from './theme';

function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [deletingEvent, setDeletingEvent] = useState<Event | null>(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await eventAPI.getAllEvents();
      setEvents(response.data);
    } catch (err) {
      setError('Failed to load events');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (eventData: EventCreatePayload) => {
    try {
      setError(null);
      const response = await eventAPI.createEvent(eventData);
      setEvents([...events, response.data]);
      setShowForm(false);
    } catch (err) {
      const axiosError = err as AxiosError<any>;
      setError(axiosError.response?.data?.error || 'Failed to create event');
    }
  };

  const handleUpdateEvent = async (eventData: EventCreatePayload) => {
    if (!editingEvent) return;
    try {
      setError(null);
      const response = await eventAPI.updateEvent(editingEvent.id, eventData);
      setEvents(events.map(e => e.id === editingEvent.id ? response.data : e));
      setEditingEvent(null);
      setShowForm(false);
    } catch (err) {
      const axiosError = err as AxiosError<any>;
      setError(axiosError.response?.data?.error || 'Failed to update event');
    }
  };

  const handleDeleteEvent = async () => {
    if (!deletingEvent) return;
    try {
      setError(null);
      await eventAPI.deleteEvent(deletingEvent.id);
      setEvents(events.filter(e => e.id !== deletingEvent.id));
      setDeletingEvent(null);
    } catch (err) {
      setError('Failed to delete event');
    }
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingEvent(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
              Event Tracking System
            </Typography>
            {!showForm && (
              <Button color="inherit" startIcon={<Add />} onClick={() => setShowForm(true)}>
                Create Event
              </Button>
            )}
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          {error && (
            <Alert
              severity="error"
              sx={{ mb: 3 }}
              action={
                <IconButton size="small" onClick={() => setError(null)}>
                  <Close fontSize="inherit" />
                </IconButton>
              }
            >
              {error}
            </Alert>
          )}

          {showForm ? (
            <EventForm
              event={editingEvent}
              onSubmit={editingEvent ? handleUpdateEvent : handleCreateEvent}
              onCancel={handleCancelForm}
            />
          ) : (
            <EventList
              events={events}
              onEdit={handleEdit}
              onDelete={setDeletingEvent}
              onView={(event) => alert(`Viewing: ${event.name}`)}
              loading={loading}
            />
          )}
        </Container>

        {deletingEvent && (
          <DeleteConfirmation
            event={deletingEvent}
            onConfirm={handleDeleteEvent}
            onCancel={() => setDeletingEvent(null)}
          />
        )}
      </Box>
    </ThemeProvider>
  );
}

export default App;