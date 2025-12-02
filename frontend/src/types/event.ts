export type LocationType = 'physical' | 'online' | 'hybrid';

export interface Event {
  id: number;
  name: string;
  description: string;
  start_datetime: string;
  end_datetime: string;
  location_type: LocationType;
  location_address: string;
  videoconference_link: string;
  min_attendees: number | null;
  max_attendees: number | null;
  location_additional_info: string;
  preparation_info: string;
  created_at: string;
  updated_at: string;
}

export interface EventFormData {
  name: string;
  description: string;
  start_datetime: string;
  end_datetime: string;
  location_type: LocationType;
  location_address: string;
  videoconference_link: string;
  min_attendees: string;
  max_attendees: string;
  location_additional_info: string;
  preparation_info: string;
}

export interface EventCreatePayload {
  name: string;
  description: string;
  start_datetime: string;
  end_datetime: string;
  location_type: LocationType;
  location_address?: string;
  videoconference_link?: string;
  min_attendees?: number | null;
  max_attendees?: number | null;
  location_additional_info?: string;
  preparation_info?: string;
}

export interface ValidationErrors {
  [key: string]: string | null;
}