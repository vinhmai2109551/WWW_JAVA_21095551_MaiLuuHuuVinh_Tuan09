import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { BookingRequest, BookingResponse } from '../type';

// Vite env prefix VITE_ recommended; default to provided LAN IP
const _env = (import.meta as unknown) as { env: { VITE_BOOKING_SERVICE_URL?: string } };
const BOOKING_SERVICE_BASE = _env.env.VITE_BOOKING_SERVICE_URL || 'http://172.16.35.160:8083';

const api: AxiosInstance = axios.create({
  baseURL: BOOKING_SERVICE_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

/**
 * Create a booking
 * POST /bookings
 */
export async function createBooking(payload: BookingRequest): Promise<BookingResponse> {
  const resp = await api.post<BookingResponse>('/bookings', payload);
  return resp.data;
}

/**
 * Get a booking by id (if supported)
 */
export async function getBookingById(id: number): Promise<BookingResponse> {
  const resp = await api.get<BookingResponse>(`/bookings/${id}`);
  return resp.data;
}

export default api;
