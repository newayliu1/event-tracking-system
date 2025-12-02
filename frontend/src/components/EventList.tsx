import React from 'react';
import { Grid, Typography, Box, CircularProgress } from '@mui/material';
import EventCard from './EventCard';
import { Event } from '../types/event';

interface EventListProps {
  events: Event[];
  onEdit: (event: Event) => void;
  onDelete: (event: Event) => void;
  onView: (event: Event) => void;
  loading: boolean;
}

const EventList: React.FC<EventListProps> = ({ events, onEdit, onDelete, onView, loading }) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (events.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          No events found. Create your first event!
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {events.map(event => (
        <Grid size={{ xs: 12, sm: 6,  md: 4}} key={event.id}>
          <EventCard event={event} onEdit={onEdit} onDelete={onDelete} onView={onView} />
        </Grid>
      ))}
    </Grid>
  );
};

export default EventList;