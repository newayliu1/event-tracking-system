import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import { Delete, Cancel } from '@mui/icons-material';
import { Event } from '../types/event';

interface DeleteConfirmationProps {
  event: Event;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmation: React.FC<DeleteConfirmationProps> = ({ event, onConfirm, onCancel }) => {
  return (
    <Dialog open={true} onClose={onCancel}>
      <DialogTitle>Confirm Delete</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete <strong>"{event.name}"</strong>?
        </DialogContentText>
        <DialogContentText color="error" sx={{ mt: 1 }}>
          This action cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} startIcon={<Cancel />}>
          Cancel
        </Button>
        <Button onClick={onConfirm} color="error" variant="contained" startIcon={<Delete />}>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmation;