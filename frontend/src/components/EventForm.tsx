import React, { useState, useEffect } from 'react';
import { Box, Button, TextField, MenuItem, Grid, Typography, Paper } from '@mui/material';
import { Save, Cancel } from '@mui/icons-material';
import { Event, EventFormData, EventCreatePayload, ValidationErrors } from '../types/event';

interface EventFormProps {
  event?: Event | null;
  onSubmit: (eventData: EventCreatePayload) => void;
  onCancel: () => void;
}

const EventForm: React.FC<EventFormProps> = ({ event, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<EventFormData>({
    name: '',
    description: '',
    start_datetime: '',
    end_datetime: '',
    location_type: 'physical',
    location_address: '',
    videoconference_link: '',
    min_attendees: '',
    max_attendees: '',
    location_additional_info: '',
    preparation_info: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (event) {
      setFormData({
        name: event.name,
        description: event.description,
        start_datetime: new Date(event.start_datetime).toISOString().slice(0, 16),
        end_datetime: new Date(event.end_datetime).toISOString().slice(0, 16),
        location_type: event.location_type,
        location_address: event.location_address || '',
        videoconference_link: event.videoconference_link || '',
        min_attendees: event.min_attendees ? String(event.min_attendees) : '',
        max_attendees: event.max_attendees ? String(event.max_attendees) : '',
        location_additional_info: event.location_additional_info || '',
        preparation_info: event.preparation_info || '',
      });
    }
  }, [event]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Event name is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.start_datetime) newErrors.start_datetime = 'Start date/time is required';
    if (!formData.end_datetime) newErrors.end_datetime = 'End date/time is required';

    if (formData.start_datetime && formData.end_datetime) {
      if (new Date(formData.end_datetime) <= new Date(formData.start_datetime)) {
        newErrors.end_datetime = 'End date/time must be after start date/time';
      }
    }

    if (formData.location_type === 'physical' && !formData.location_address.trim()) {
      newErrors.location_address = 'Location address is required for physical events';
    }

    if (formData.location_type === 'hybrid' && !formData.location_address.trim()) {
      newErrors.location_address = 'Location address is required for hybrid events';
    }

    if (formData.location_type === 'online' && !formData.videoconference_link.trim()) {
      newErrors.videoconference_link = 'Video link is required for online events';
    }

    if (formData.videoconference_link.trim()) {
      try {
        new URL(formData.videoconference_link);
      } catch {
        newErrors.videoconference_link = 'Please enter a valid URL';
      }
    }

    if (formData.min_attendees && formData.max_attendees) {
      const min = parseInt(formData.min_attendees);
      const max = parseInt(formData.max_attendees);
      if (!isNaN(min) && !isNaN(max) && min > max) {
        newErrors.max_attendees = 'Max must be greater than min';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const submitData: EventCreatePayload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      start_datetime: new Date(formData.start_datetime).toISOString(),
      end_datetime: new Date(formData.end_datetime).toISOString(),
      location_type: formData.location_type,
      location_address: formData.location_address.trim() || undefined,
      videoconference_link: formData.videoconference_link.trim() || undefined,
      min_attendees: formData.min_attendees ? parseInt(formData.min_attendees) : null,
      max_attendees: formData.max_attendees ? parseInt(formData.max_attendees) : null,
      location_additional_info: formData.location_additional_info.trim() || undefined,
      preparation_info: formData.preparation_info.trim() || undefined,
    };

    onSubmit(submitData);
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        {event ? 'Edit Event' : 'Create New Event'}
      </Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              required
              label="Event Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              required
              multiline
              rows={4}
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              error={!!errors.description}
              helperText={errors.description}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              required
              type="datetime-local"
              label="Start Date & Time"
              name="start_datetime"
              value={formData.start_datetime}
              onChange={handleChange}
              error={!!errors.start_datetime}
              helperText={errors.start_datetime}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              required
              type="datetime-local"
              label="End Date & Time"
              name="end_datetime"
              value={formData.end_datetime}
              onChange={handleChange}
              error={!!errors.end_datetime}
              helperText={errors.end_datetime}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              select
              required
              label="Location Type"
              name="location_type"
              value={formData.location_type}
              onChange={handleChange}
            >
              <MenuItem value="physical">Physical Location</MenuItem>
              <MenuItem value="online">Online</MenuItem>
              <MenuItem value="hybrid">Hybrid</MenuItem>
            </TextField>
          </Grid>

          {(formData.location_type === 'physical' || formData.location_type === 'hybrid') && (
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required={formData.location_type === 'physical'}
                label="Location Address"
                name="location_address"
                value={formData.location_address}
                onChange={handleChange}
                error={!!errors.location_address}
                helperText={errors.location_address}
              />
            </Grid>
          )}

          {(formData.location_type === 'online' || formData.location_type === 'hybrid') && (
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required={formData.location_type === 'online'}
                type="url"
                label="Video Conference Link"
                name="videoconference_link"
                value={formData.videoconference_link}
                onChange={handleChange}
                error={!!errors.videoconference_link}
                helperText={errors.videoconference_link}
              />
            </Grid>
          )}

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              type="number"
              label="Minimum Attendees"
              name="min_attendees"
              value={formData.min_attendees}
              onChange={handleChange}
              inputProps={{ min: 1 }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              type="number"
              label="Maximum Attendees"
              name="max_attendees"
              value={formData.max_attendees}
              onChange={handleChange}
              error={!!errors.max_attendees}
              helperText={errors.max_attendees}
              inputProps={{ min: 1 }}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Additional Location Information"
              name="location_additional_info"
              value={formData.location_additional_info}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Preparation Information"
              name="preparation_info"
              value={formData.preparation_info}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button variant="outlined" startIcon={<Cancel />} onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" startIcon={<Save />}>
                {event ? 'Update' : 'Create'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default EventForm;