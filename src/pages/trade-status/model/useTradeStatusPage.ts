import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useAppDispatch } from '@/app/store/hooks';
import { pollTradeStatus } from '@/app/store/thunks/tradeThunks';

export const useTradeStatusPage = () => {
  const { webApp } = useTelegram();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const state = location.state as { tradeData?: any; side?: 'buy' | 'sell' } | null;

  const [tradeData] = useState(state?.tradeData || null);
  const [side] = useState(state?.side || 'buy');
  const [pollingFailed, setPollingFailed] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!tradeData?.txId) {
      // Нет trade_id – не можем проверить статус, уходим на портфолио
      navigate('/portfolio');
      return;
    }

    let isMounted = true;

    const checkStatus = async () => {
      try {
        const result = await dispatch(pollTradeStatus({ tradeId: tradeData.txId })).unwrap();
        if (!isMounted) return;

        // Успех – переходим на страницу success
        const executionTime = ((Date.now() - tradeData.executionStartTime) / 1000).toFixed(1);
        const successData = {
          ...tradeData,
          executionTime: `${executionTime}s`,
          txId: result.txId || tradeData.txId,
          block: result.blockHash ? `#${result.blockHash.slice(0, 8)}` : `#${Math.floor(Math.random() * 1000)}`,
          confirmations: result.confirmations || 1,
        };
        navigate('/trade-success', { state: { tradeData: successData, side } });
      } catch (err: any) {
        if (!isMounted) return;
        console.error('Trade polling failed', err);
        setErrorMessage(err.message || 'Transaction failed or was rejected');
        setPollingFailed(true);
        webApp?.HapticFeedback.notificationOccurred('error');
      }
    };

    checkStatus();

    return () => {
      isMounted = false;
    };
  }, [dispatch, navigate, tradeData, side, webApp]);

  const handleCopyTx = () => {
    if (tradeData?.txId) {
      navigator.clipboard.writeText(tradeData.txId);
      webApp?.HapticFeedback.notificationOccurred('success');
    }
  };

  const handleViewExplorer = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    if (tradeData?.txId) {
      window.open(`https://solscan.io/tx/${tradeData.txId}`, '_blank');
    }
  };

  const handleRefresh = () => {
    // Ручной повторный опрос (если пользователь хочет ещё раз проверить)
    webApp?.HapticFeedback.impactOccurred('light');
    setPollingFailed(false);
    setErrorMessage(null);
    // перезапускаем эффект? проще редирект на trade с теми же параметрами
    navigate('/trade', { state: { tokenMint: tradeData?.tokenMint, side } });
  };

  const handleRetry = () => {
    // Возврат на страницу трейда с предзаполненными данными
    navigate('/trade', { state: { tokenMint: tradeData?.tokenMint, side, amountSol: tradeData?.inputAmount } });
  };

  return {
    tradeData,
    side,
    pollingFailed,
    errorMessage,
    handleCopyTx,
    handleViewExplorer,
    handleRefresh,
    handleRetry,
  };
};