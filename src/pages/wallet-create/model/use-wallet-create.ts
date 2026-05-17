import { useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { createGeneratedWallet } from '@/app/store/thunks/walletThunks';

export const useWalletCreate = () => {
  const dispatch = useAppDispatch();
  const { address, loading, error } = useAppSelector(state => state.wallet);
  const [wallet, setWallet] = useState<{ address: string } | null>(null);

  const createWallet = useCallback(async () => {
    try {
      const result = await dispatch(createGeneratedWallet()).unwrap();
      setWallet({ address: result.walletAddress });
    } catch (err) {
      // ошибка уже в сторе
    }
  }, [dispatch]);

  return {
    wallet: wallet ?? (address ? { address } : null),
    loading,
    error,
    createWallet,
  };
};