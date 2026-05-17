import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useAppDispatch } from '@/app/store/hooks';
import { importPrivateKey } from '@/app/store/thunks/walletThunks';

export const useImportWallet = () => {
  const navigate = useNavigate();
  const { webApp } = useTelegram();
  const dispatch = useAppDispatch();
  const [privateKey, setPrivateKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImport = async () => {
    if (!privateKey.trim()) {
      setError('Private key is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await dispatch(importPrivateKey(privateKey.trim())).unwrap();
      webApp?.HapticFeedback.notificationOccurred('success');
      navigate('/portfolio');
    } catch (err: any) {
      setError(err.message || 'Failed to import wallet');
      webApp?.HapticFeedback.notificationOccurred('error');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate(-1);
  };

  return {
    privateKey,
    setPrivateKey,
    loading,
    error,
    handleImport,
    handleBack,
  };
};