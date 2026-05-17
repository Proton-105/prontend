import { useNavigate, useLocation } from 'react-router-dom';
import { useTelegram } from '@/app/providers/telegram-provider';

export const useTradeSuccessPage = () => {
  const { webApp } = useTelegram();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { tradeData?: any; side?: 'buy' | 'sell' } | null;

  const tradeData = state?.tradeData || {
    tokenSymbol: 'Unknown',
    inputAmount: 0,
    outputAmount: 0,
    entryPrice: 0,
    block: 'N/A',
    slippage: '0%',
    saved: '0',
    executionTime: '0s',
    positionId: '',
    takeProfit: '+0%',
    stopLoss: '-0%',
  };
  const side = state?.side || 'buy';

  const handleViewPosition = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    if (tradeData.positionId) {
      navigate(`/position/${tradeData.positionId}`);
    } else {
      navigate('/portfolio');
    }
  };

  const handleBuyMore = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate('/trade', {
      state: {
        tokenMint: tradeData.tokenMint || '',
        side: 'buy',
      },
    });
  };

  const handleViewExplorer = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    if (tradeData.txId) {
      window.open(`https://solscan.io/tx/${tradeData.txId}`, '_blank');
    }
  };

  const handleShare = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    let text = '';
    if (side === 'buy') {
      text = `I just bought ${tradeData.outputAmount} ${tradeData.tokenSymbol} on MarketMuncher!`;
    } else {
      text = `I just sold ${tradeData.outputAmount} ${tradeData.tokenSymbol} on MarketMuncher!`;
    }
    if (navigator.share) {
      navigator.share({
        title: side === 'buy' ? 'Purchase Confirmed' : 'Sale Confirmed',
        text,
      });
    } else {
      navigator.clipboard.writeText(text);
      webApp?.HapticFeedback.notificationOccurred('success');
    }
  };

  return {
    tradeData,
    side,
    handleViewPosition,
    handleBuyMore,
    handleViewExplorer,
    handleShare,
  };
};