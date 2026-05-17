import { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { executeTrade } from '@/app/store/thunks/tradeThunks';

export const usePositionDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { webApp, colorScheme } = useTelegram();
  const dispatch = useAppDispatch();
  const positions = useAppSelector(state => state.portfolio.positions);
  const [position, setPosition] = useState(positions.find(p => p.id === id));

  useEffect(() => {
    setPosition(positions.find(p => p.id === id));
  }, [id, positions]);

  const handleBack = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate(-1);
  };

  const handleClosePosition = useCallback(async () => {
    if (!position) return;
    webApp?.HapticFeedback.impactOccurred('medium');
    try {
      await dispatch(executeTrade({
        side: 'sell',
        tokenMint: position.tokenAddress,
        amountSol: position.valueCurrent,
        percent: 100,
      })).unwrap();
      webApp?.HapticFeedback.notificationOccurred('success');
      navigate('/portfolio');
    } catch (err) {
      webApp?.HapticFeedback.notificationOccurred('error');
      console.error('Close position failed', err);
    }
  }, [dispatch, navigate, position, webApp]);

  const handleAddToPosition = () => {
    webApp?.HapticFeedback.impactOccurred('medium');
    if (position) {
      navigate('/trade', {
        state: {
          tokenMint: position.tokenAddress,
          side: 'buy',
        },
      });
    }
  };

  const handleToggleTakeProfit = (enabled: boolean) => {
    webApp?.HapticFeedback.impactOccurred('light');
    // TODO: API для установки TP
    console.log('Take profit toggled', enabled, position?.id);
  };

  const handleToggleStopLoss = (enabled: boolean) => {
    webApp?.HapticFeedback.impactOccurred('light');
    // TODO: API для установки SL
    console.log('Stop loss toggled', enabled, position?.id);
  };

  const handleModifySmartExit = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    // TODO: модалка редактирования TP/SL
  };

  return {
    position,
    loading: !position,
    colorScheme,
    handleBack,
    handleClosePosition,
    handleAddToPosition,
    handleToggleTakeProfit,
    handleToggleStopLoss,
    handleModifySmartExit,
  };
};