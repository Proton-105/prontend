// app/providers/AuthProvider.tsx
import React, { useEffect, useState, useRef } from 'react';
import { useTelegram } from './telegram-provider';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { loginWithTelegram } from '@/app/store/thunks/authThunks';
import { fetchCurrentWallet, fetchWalletsList } from '@/app/store/thunks/walletThunks';
import { RootState } from '@/app/store';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { initData, isReady } = useTelegram();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((state: RootState) => state.auth.isAuthenticated);
  const [authChecked, setAuthChecked] = useState(false);
  const [loading, setLoading] = useState(true);
  const dataFetched = useRef(false);

  useEffect(() => {
    if (!isReady) return;

    const initAuth = async () => {
      if (!isAuthenticated && initData) {
        try {
          await dispatch(loginWithTelegram(initData)).unwrap();
        } catch (err) {
          console.error('Auth failed', err);
        }
      }
      setAuthChecked(true);
    };
    initAuth();
  }, [isReady, initData, isAuthenticated, dispatch]);

  useEffect(() => {
    if (isAuthenticated && !dataFetched.current) {
      dataFetched.current = true;
      // Сначала загружаем текущий кошелек (для hasWallet), потом список (для модалок)
      Promise.all([
        dispatch(fetchCurrentWallet()),
        dispatch(fetchWalletsList()),
      ]).finally(() => setLoading(false));
    } else if (!isAuthenticated && authChecked) {
      setLoading(false);
    }
  }, [isAuthenticated, dispatch, authChecked]);

  if (!authChecked || loading) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
};