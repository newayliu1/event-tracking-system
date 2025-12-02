import React from 'react';
import { Card, CardContent, CardActions, Typography, Button, Chip, Box, Stack } from '@mui/material';
import { Edit, Delete, Visibility, LocationOn, VideoCall, Group } from '@mui/icons-material';
import { format } from 'date-fns';
import { Event } from '../types/event';

interface EventCardProps {
  event: Event;
  onEdit: (event: Event) => void;
  onDelete: (event: Event) => void;
  onView: (event: Event) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onEdit, onDelete, onView }) => {
  const formatDateTime = (dateString: string): string => {
    try {
      return format(new Date(dateString), 'PPp');
    } catch {
      return dateString;
    }
  };

  return (
    <Card elevation={2} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h5" component="h3">
            {event.name}
          </Typography>
          <Chip label={event.location_type} color="primary" size="small" />
        </Box>

        <Typography variant="body2" color="text.secondary" paragraph>
          {event.description}
        </Typography>

        <Stack spacing={1}>
          <Typography variant="body2">
            <strong>Start:</strong> {formatDateTime(event.start_datetime)}
          </Typography>
          <Typography variant="body2">
            <strong>End:</strong> {formatDateTime(event.end_datetime)}
          </Typography>

          {event.location_address && (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <LocationOn fontSize="small" color="action" />
              <Typography variant="body2">{event.location_address}</Typography>
            </Box>
          )}

          {event.videoconference_link && (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <VideoCall fontSize="small" color="action" />
              <Button size="small" href={event.videoconference_link} target="_blank">
                Join Meeting
              </Button>
            </Box>
          )}

          {(event.min_attendees || event.max_attendees) && (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Group fontSize="small" color="action" />
              <Typography variant="body2">
                {event.min_attendees && `Min: ${event.min_attendees}`}
                {event.min_attendees && event.max_attendees && ' - '}
                {event.max_attendees && `Max: ${event.max_attendees}`}
              </Typography>
            </Box>
          )}
        </Stack>
      </CardContent>

      <CardActions sx={{ justifyContent: 'flex-end', p: 2, pt: 0 }}>
        <Button size="small" startIcon={<Visibility />} onClick={() => onView(event)}>
          View
        </Button>
        <Button size="small" startIcon={<Edit />} onClick={() => onEdit(event)}>
          Edit
        </Button>
        <Button size="small" color="error" startIcon={<Delete />} onClick={() => onDelete(event)}>
          Delete
        </Button>
      </CardActions>
    </Card>
  );
};

export default EventCard;