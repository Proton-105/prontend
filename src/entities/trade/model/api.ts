import { apiClient } from '@/shared/lib/api-client';
import { TokenInfo, TradeQuoteResponse, TradeSubmitResponse, TradeStatusResponse } from './types';

export const tradeApi = {
  validateToken: (mintAddress: string): Promise<TokenInfo> =>
    apiClient.request('/api/v1/trade/validate-token', {
      method: 'POST',
      body: JSON.stringify({ mintAddress }),
    }),

  getQuote: (tokenMint: string, amountSol: number, payToken: string = 'SOL'): Promise<TradeQuoteResponse> =>
    apiClient.request('/api/v1/trade/quote', {
      method: 'POST',
      body: JSON.stringify({
        tokenMint,
        payToken,
        amount: amountSol.toString(),
        slippageBps: 100,
        executionMode: 'normal',
      }),
    }),

  buy: (mint: string, amountSol: number, slippageBps = 100, priorityFee = 0): Promise<TradeSubmitResponse> =>
    apiClient.request('/api/v1/trade/buy', {
      method: 'POST',
      body: JSON.stringify({
        mint,
        amount_sol: amountSol.toString(),
        slippage_bps: slippageBps,
        priority_fee: priorityFee,
        anti_mev: false,
      }),
    }),

  sell: (mint: string, percent: number, slippageBps = 100, priorityFee = 0): Promise<TradeSubmitResponse> =>
    apiClient.request('/api/v1/trade/sell', {
      method: 'POST',
      body: JSON.stringify({
        mint,
        percent,
        slippage_bps: slippageBps,
        priority_fee: priorityFee,
        anti_mev: false,
      }),
    }),

  // НОВЫЙ МЕТОД – получение статуса трейда по trade_id
  getTradeStatus: (tradeId: string): Promise<TradeStatusResponse> =>
    apiClient.request(`/api/v1/trade/status/${tradeId}`, {
      method: 'GET',
    }),
};