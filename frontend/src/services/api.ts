import axios, { AxiosResponse } from 'axios';
import { Event, EventCreatePayload } from '../types/event';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const eventAPI = {
  getAllEvents: (): Promise<AxiosResponse<Event[]>> => {
    return api.get<Event[]>('/events/');
  },

  getEvent: (id: number): Promise<AxiosResponse<Event>> => {
    return api.get<Event>(`/events/${id}/`);
  },

  createEvent: (eventData: EventCreatePayload): Promise<AxiosResponse<Event>> => {
    return api.post<Event>('/events/', eventData);
  },

  updateEvent: (id: number, eventData: EventCreatePayload): Promise<AxiosResponse<Event>> => {
    return api.put<Event>(`/events/${id}/`, eventData);
  },

  deleteEvent: (id: number): Promise<AxiosResponse<void>> => {
    return api.delete<void>(`/events/${id}/`);
  },
};

export default api;