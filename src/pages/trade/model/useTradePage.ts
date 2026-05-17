import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { setCurrentTrade, clearCurrentTrade } from '@/app/store/slices/transactionsSlice';
import { executeTrade } from '@/app/store/thunks/tradeThunks';
import { tradeApi } from '@/entities/trade/model/api';
import { TradeQuoteResponse } from '@/entities/trade/model/types';
import { debounce } from 'lodash';

export const useTradePage = () => {
  const { webApp } = useTelegram();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();

  const state = location.state as {
    tokenMint?: string;
    side?: 'buy' | 'sell';
    amountSol?: number;
  } | null;

  const walletBalance = useAppSelector(state => state.portfolio.summary.totalBalanceUsd);
  const currentTrade = useAppSelector(state => state.transactions.currentTrade);
 const { balanceUsd } = useAppSelector(state => state.wallet);
  const [side, setSide] = useState<'buy' | 'sell'>(state?.side || currentTrade?.side || 'buy');
  const [tokenMint, setTokenMint] = useState(state?.tokenMint || currentTrade?.tokenMint || '');
  const [amountSol, setAmountSol] = useState(state?.amountSol || currentTrade?.amountSol || 0);
  const [quote, setQuote] = useState<TradeQuoteResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [executing, setExecuting] = useState(false);
  const [tokenInfo, setTokenInfo] = useState<{ symbol: string; decimals: number } | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const availableSol = balanceUsd; // временно

  // Валидация адреса токена
  const validateToken = useCallback(async (mint: string) => {
    if (!mint.trim()) {
      setTokenInfo(null);
      setValidationError(null);
      return;
    }
    try {
      const info = await tradeApi.validateToken(mint);
      setTokenInfo({ symbol: info.symbol, decimals: info.decimals });
      setValidationError(null);
    } catch (err: any) {
      setTokenInfo(null);
      setValidationError(err.message || 'Invalid token address');
    }
  }, []);

  // Запрос котировки с дебаунсом
  const fetchQuote = useCallback(
    debounce(async (mint: string, amount: number) => {
      if (!mint || !amount || amount <= 0) {
        setQuote(null);
        return;
      }
      setLoading(true);
      try {
        const data = await tradeApi.getQuote(mint, amount);
        setQuote(data);
      } catch (err) {
        console.error('Quote fetch failed', err);
        setQuote(null);
      } finally {
        setLoading(false);
      }
    }, 500),
    []
  );

  // Сохраняем текущий трейд в store
  useEffect(() => {
    dispatch(setCurrentTrade({ side, tokenMint, amountSol }));
  }, [side, tokenMint, amountSol, dispatch]);

  // Валидация при изменении адреса
  useEffect(() => {
    validateToken(tokenMint);
  }, [tokenMint, validateToken]);

  // Запрос котировки при изменении суммы или стороны
  useEffect(() => {
    if (tokenMint && amountSol > 0 && tokenInfo) {
      fetchQuote(tokenMint, amountSol);
    } else {
      setQuote(null);
    }
  }, [tokenMint, amountSol, side, tokenInfo, fetchQuote]);

// Внутри handleExecute после успешного выполнения:
const handleExecute = async () => {
  if (!tokenMint || amountSol <= 0) return;

  setExecuting(true);
  try {
    const result = await dispatch(executeTrade({
      side,
      tokenMint,
      amountSol,
      percent: side === 'sell' ? (amountSol / (quote?.inputAmount ? parseFloat(quote.inputAmount) : 1)) * 100 : undefined,
    })).unwrap();

    webApp?.HapticFeedback.notificationOccurred('success');
    dispatch(clearCurrentTrade());

    // Подготовка данных для страницы статуса
    const outputAmount = quote ? parseFloat(quote.outputAmount) : 0;
    const inputAmount = amountSol;
    const slippageBps = 100; // TODO: взять из настроек
    const minReceived = outputAmount * (1 - slippageBps / 10000);
    const saved = inputAmount - minReceived; // в SOL

    const tradeData = {
      tokenSymbol: tokenInfo?.symbol || result.tokenSymbol,
      tokenMint: tokenMint,
      inputAmount: inputAmount,
      outputAmount: outputAmount,
      inputUnit: 'SOL',
      outputUnit: tokenInfo?.symbol || 'TOKEN',
      slippage: `${(quote?.priceImpact || 0) * 100}%`,
      txId: result.tradeId,
  
      entryPrice: outputAmount ? outputAmount / inputAmount : 0,
      minimumReceived: minReceived,
      saved: saved.toFixed(6),
      executionStartTime: Date.now(),
    };

    navigate('/trade-status', {
      state: {
        tradeData,
        side,
      },
    });
  } catch (err: any) {
    webApp?.HapticFeedback.notificationOccurred('error');
    console.error('Trade execution failed', err);
  } finally {
    setExecuting(false);
  }
};

  const handleBack = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate(-1);
  };

  return {
    side,
    setSide,
    tokenMint,
    setTokenMint,
    amountSol,
    setAmountSol,
    quote,
    loading,
    executing,
    availableSol,
    handleExecute,
    handleBack,
    tokenInfo,
    validationError,
  };
};