import { apiClient } from '@/shared/lib/api-client';

export interface AuthTokenResponse {
  access_token: string;
  refresh_token: string;
  access_expires_at: string;
  refresh_expires_at: string;
}

export interface AuthMeResponse {
  id: number;
  telegram_id: number;
  username: string;
  expires_at: string;
}

export const authApi = {
  login: (initData: string): Promise<AuthTokenResponse> => {
    return apiClient.request('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ init_data: initData.trim() }),
    });
  },

  refresh: (refreshToken: string): Promise<AuthTokenResponse> => {
    return apiClient.request('/api/v1/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
  },

  me: (): Promise<AuthMeResponse> => {
    return apiClient.request('/api/v1/auth/me', { method: 'GET' });
  },

  logout: (refreshToken: string): Promise<void> => {
    return apiClient.request('/api/v1/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
  },
};