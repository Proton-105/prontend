// import axios, { AxiosError, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
// import { store } from '@/app/store';
// import { AuthTokenResponse } from './types';

// export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.marketmuncher.org/api/v1';

// const apiClient = axios.create({
//   baseURL: API_BASE_URL,
//   headers: { 'Content-Type': 'application/json' },
// });

// let isRefreshing = false;
// let failedQueue: Array<{ resolve: (value?: unknown) => void; reject: (reason?: any) => void }> = [];

// const processQueue = (error: AxiosError | null, token: string | null = null) => {
//   failedQueue.forEach(prom => {
//     if (error) prom.reject(error);
//     else prom.resolve(token);
//   });
//   failedQueue = [];
// };

// apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
//   const state = store.getState();
//   const accessToken = state.auth?.accessToken;
//   if (accessToken && config.headers) {
//     config.headers.Authorization = `Bearer ${accessToken}`;
//   }
//   return config;
// });

// apiClient.interceptors.response.use(
//   (response: AxiosResponse) => response,
//   async (error: AxiosError) => {
//     const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
//     if (error.response?.status === 401 && !originalRequest._retry) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject });
//         }).then(() => apiClient(originalRequest)).catch(err => Promise.reject(err));
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         const refreshToken = store.getState().auth?.refreshToken;
//         if (!refreshToken) throw new Error('No refresh token');

//         const response = await axios.post<AuthTokenResponse>(
//           `${API_BASE_URL}/auth/refresh`,
//           { refresh_token: refreshToken }
//         );
//         const { access_token, refresh_token, access_expires_at, refresh_expires_at } = response.data;

//         store.dispatch({
//           type: 'auth/setTokens',
//           payload: { accessToken: access_token, refreshToken: refresh_token, accessExpiresAt: access_expires_at, refreshExpiresAt: refresh_expires_at }
//         });

//         processQueue(null, access_token);
//         return apiClient(originalRequest);
//       } catch (refreshError) {
//         processQueue(refreshError as AxiosError, null);
//         store.dispatch({ type: 'auth/resetAuth' });
//         return Promise.reject(refreshError);
//       } finally {
//         isRefreshing = false;
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// export default apiClient;