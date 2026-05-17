import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '@/entities/auth/api';
import { apiClient } from '@/shared/lib/api-client';
import { setTokens, setUser, logout as logoutAction } from '../slices/authSlice';
import { clearWallet } from '../slices/walletSlice';

export const loginWithTelegram = createAsyncThunk(
  'auth/loginWithTelegram',
  async (initData: string, { dispatch }) => {
    const tokens = await authApi.login(initData);
    apiClient.setTokens(tokens.access_token, tokens.refresh_token);
    dispatch(setTokens({ access: tokens.access_token, refresh: tokens.refresh_token }));
    const user = await authApi.me();
    dispatch(setUser(user));
    return tokens;
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { getState, dispatch }) => {
    const state = getState() as any;
    const refreshToken = state.auth.refreshToken;
    if (refreshToken) {
      await authApi.logout(refreshToken);
    }
    apiClient.clearTokens();
    dispatch(logoutAction());
    dispatch(clearWallet());
  }
);