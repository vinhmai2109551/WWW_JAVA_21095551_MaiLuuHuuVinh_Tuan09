import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { TourResponse, TourCreateRequest } from '../type';

// Vite env prefix VITE_ recommended; default to provided LAN IP
const _env = (import.meta as unknown) as { env: { VITE_TOUR_SERVICE_URL?: string } };
const TOUR_SERVICE_BASE = _env.env.VITE_TOUR_SERVICE_URL || 'http://172.16.35.50:8082';

const api: AxiosInstance = axios.create({
  baseURL: TOUR_SERVICE_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

/**
 * Fetch all tours
 * GET /tours
 */
export async function getTours(): Promise<TourResponse[]> {
  const resp = await api.get<TourResponse[]>('/tours');
  return resp.data;
}

/**
 * Fetch tour by id
 * GET /tours/{id}
 */
export async function getTourById(id: number): Promise<TourResponse> {
  const resp = await api.get<TourResponse>(`/tours/${id}`);
  return resp.data;
}

/**
 * Create a new tour (admin/internal use)
 * POST /tours (optional, if backend supports)
 */
export async function createTour(payload: TourCreateRequest): Promise<TourResponse> {
  const resp = await api.post<TourResponse>('/tours', payload);
  return resp.data;
}

export default api;
