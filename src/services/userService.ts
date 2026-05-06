import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { UserResponse ,UserRegistrationRequest } from '../type';

// Configure an axios instance for the User Service. You can override the base URL
// via REACT_APP_USER_SERVICE_URL environment variable when running locally.
// Vite exposes env variables via import.meta.env and variables must be prefixed with VITE_
const _env = (import.meta as unknown) as { env: { VITE_USER_SERVICE_URL?: string } };
const USER_SERVICE_BASE = _env.env.VITE_USER_SERVICE_URL || 'http://172.16.64.85:8081';
const api: AxiosInstance = axios.create({
  baseURL: USER_SERVICE_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

/**
 * Register a new user on the User Service.
 * POST /register or POST /users depending on your API. Adjust endpoint as needed.
 */
export async function registerUser(payload: UserRegistrationRequest): Promise<UserResponse> {
  const resp = await api.post<UserResponse>('/register', payload);
  return resp.data;
}

/**
 * Login user. The assignment specified POST /login.
 */
export async function loginUser(payload: UserRegistrationRequest): Promise<UserResponse> {
  const resp = await api.post<UserResponse>('/login', payload);
  return resp.data;
}

/**
 * Fetch user by id: GET /users/{id}
 */
export async function getUserById(id: number): Promise<UserResponse> {
  const resp = await api.get<UserResponse>(`/users/${id}`);
  return resp.data;
}

export default api;
