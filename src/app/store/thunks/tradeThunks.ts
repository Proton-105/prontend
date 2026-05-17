import { createAsyncThunk } from '@reduxjs/toolkit';
import { tradeApi } from '@/entities/trade/model/api';
import { addPosition } from '../slices/portfolioSlice';
import { addTransaction } from '../slices/transactionsSlice';
import { RootState } from '../index';

interface ExecuteTradeParams {
  side: 'buy' | 'sell';
  tokenMint: string;
  amountSol: number;
  percent?: number;
}

export const executeTrade = createAsyncThunk(
  'trade/execute',
  async (params: ExecuteTradeParams, { dispatch, getState }) => {
    const state = getState() as RootState;
    const slippage = state.settings?.slippage || 100; // bps

    let result;
    if (params.side === 'buy') {
      result = await tradeApi.buy(params.tokenMint, params.amountSol, slippage);
    } else {
      // Для продажи нужно вычислить процент от позиции
      const position = state.portfolio.positions.find(p => p.tokenAddress === params.tokenMint);
      if (!position) throw new Error('Position not found');
      const percent = Math.min(100, Math.max(1, (params.amountSol / position.valueCurrent) * 100));
      result = await tradeApi.sell(params.tokenMint, Math.round(percent), slippage);
    }

    // Получаем информацию о токене
    let tokenInfo;
    try {
      tokenInfo = await tradeApi.validateToken(params.tokenMint);
    } catch (e) {
      tokenInfo = { symbol: 'UNKNOWN', name: 'Unknown', decimals: 9, address: params.tokenMint };
    }

    // Создаём запись транзакции
    const transaction = {
      id: result.trade_id,
      type: params.side,
      tokenSymbol: tokenInfo.symbol,
      tokenAddress: params.tokenMint,
      amount: params.side === 'buy' ? params.amountSol : params.amountSol, // TODO: для продажи нужно количество токенов
      price: 0, // можно взять из котировки, но пока нет
      timestamp: Date.now(),
      txId: result.trade_id,
      status: 'pending' as const,
    };
    dispatch(addTransaction(transaction));

    // Если покупка, добавляем позицию (упрощённо)
    if (params.side === 'buy') {
      const newPosition = {
        id: result.trade_id,
        tokenSymbol: tokenInfo.symbol,
        tokenName: tokenInfo.name,
        tokenAddress: params.tokenMint,
        entryPrice: 0, // будет обновлено позже из истории
        currentPrice: 0,
        amount: 0,
        pnlPercent: 0,
        pnlAbsolute: 0,
        isLong: true,
        valueStart: params.amountSol,
        valueCurrent: params.amountSol,
        leverage: 1,
        collateral: params.amountSol,
        liquidationPrice: 0,
        fundingRate: 0,
        fees: 0,
        age: '0s',
        size: 0,
        markPrice: 0,
      };
      dispatch(addPosition(newPosition));
    }

    return { success: true, tradeId: result.trade_id, tokenSymbol: tokenInfo.symbol };
  }
);
interface PollTradeStatusParams {
  tradeId: string;
  maxAttempts?: number;
  intervalMs?: number;
}

export const pollTradeStatus = createAsyncThunk(
  'trade/pollStatus',
  async ({ tradeId, maxAttempts = 15, intervalMs = 2000 }: PollTradeStatusParams) => {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const status = await tradeApi.getTradeStatus(tradeId);
      if (status.status === 'success') {
        return { success: true, txId: status.txId, blockHash: status.blockHash, confirmations: status.confirmations };
      }
      if (status.status === 'failed') {
        throw new Error(status.error || 'Trade failed on backend');
      }
      // status === 'pending' – ждём и повторяем
      await new Promise(resolve => setTimeout(resolve, intervalMs));
    }
    throw new Error('Trade confirmation timeout: still pending after ' + (maxAttempts * intervalMs / 1000) + ' seconds');
  }
);