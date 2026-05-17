import { useNavigate } from 'react-router-dom';
import { useTelegram } from '@/app/providers/telegram-provider';

export const useWelcome = () => {
  const navigate = useNavigate();
  const { webApp } = useTelegram();

  const handleCreateWallet = () => {
    webApp?.HapticFeedback.impactOccurred('medium');
    navigate('/wallet-create');
  };

  const handleImportWallet = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate('/import-wallet');
  };

  return {
    handleCreateWallet,
    handleImportWallet,
  };
};