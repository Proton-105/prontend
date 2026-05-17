import { TradeParams, TradeQuote } from './types';
import { mockTokens } from './mockTokens';

export const mockQuotes: Record<string, TradeQuote> = {
  [mockTokens.BONK.address]: {
    estimatedReceived: 5000000,
    priceImpact: 0.002,
    networkFee: 0.00005,
    minimumReceived: 4950000,
    tokenSymbol: 'BONK',
  },
  [mockTokens.WIF.address]: {
    estimatedReceived: 0.5,
    priceImpact: 0.003,
    networkFee: 0.00005,
    minimumReceived: 0.498,
    tokenSymbol: 'WIF',
  },
  [mockTokens.POPCAT.address]: {
    estimatedReceived: 2.0,
    priceImpact: 0.004,
    networkFee: 0.00005,
    minimumReceived: 1.99,
    tokenSymbol: 'POPCAT',
  },
  [mockTokens.MUNCH.address]: {
    estimatedReceived: 4230.5,
    priceImpact: 0.005,
    networkFee: 0.00005,
    minimumReceived: 4200.25,
    tokenSymbol: 'MUNCH',
  },
};

export const fetchQuote = (params: TradeParams): Promise<TradeQuote> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const quote = mockQuotes[params.tokenAddress];
      if (quote) {
        resolve(quote);
      } else {
        // fallback на случай неизвестного адреса
        resolve({
          estimatedReceived: 1000,
          priceImpact: 0.01,
          networkFee: 0.0001,
          minimumReceived: 990,
          tokenSymbol: 'UNKNOWN',
        });
      }
    }, 300);
  });
};

export const executeTrade = (params: TradeParams): Promise<{ success: boolean; txId?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        txId: `mock_tx_${params.tokenAddress.slice(0, 4)}_${Date.now()}`,
      });
    }, 500);
  });
};