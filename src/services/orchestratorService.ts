import axios from 'axios';
import type { AxiosInstance } from 'axios';

// Vite env prefix VITE_ recommended; default to provided LAN IP
const _env = (import.meta as unknown) as { env: { VITE_ORCHESTRATOR_URL?: string } };
const ORCHESTRATOR_BASE = _env.env.VITE_ORCHESTRATOR_URL || 'http://192.168.1.10:8080';

const api: AxiosInstance = axios.create({
  baseURL: ORCHESTRATOR_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000, // longer timeout for orchestration flow
});

export interface BookTourRequest {
  userId: number;
  tourId: number;
  guests: number;
  totalPrice: number;
  paymentMethod?: string;
}

export interface BookTourResponse {
  success: boolean;
  message: string;
  bookingId?: number;
  paymentId?: number;
  bookingDetails?: {
    userId: number;
    tourId: number;
    totalPrice: number;
    status: string;
    createdAt: string;
  };
}

/**
 * Book a tour through the Orchestrator
 * This endpoint orchestrates the entire flow:
 * 1. Validate user (User Service)
 * 2. Get tour info (Tour Service)
 * 3. Create booking (Booking Service)
 * 4. Process payment (Payment Service)
 * 5. Return result
 * 
 * POST /book-tour
 */
export async function bookTour(payload: BookTourRequest): Promise<BookTourResponse> {
  const resp = await api.post<BookTourResponse>('/book-tour', payload);
  return resp.data;
}

export default api;
