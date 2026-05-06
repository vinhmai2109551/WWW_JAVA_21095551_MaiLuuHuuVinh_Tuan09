import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { PaymentRequest, PaymentResponse } from '../type';

// Vite env prefix VITE_ recommended; default to provided LAN IP
const _env = (import.meta as unknown) as { env: { VITE_PAYMENT_SERVICE_URL?: string } };
const PAYMENT_SERVICE_BASE = _env.env.VITE_PAYMENT_SERVICE_URL || 'http://172.16.35.160:8084';

const api: AxiosInstance = axios.create({
  baseURL: PAYMENT_SERVICE_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

/**
 * Process payment
 * POST /payments
 */
export async function processPayment(payload: PaymentRequest): Promise<PaymentResponse> {
  const resp = await api.post<PaymentResponse>('/payments', payload);
  return resp.data;
}

export default api;
