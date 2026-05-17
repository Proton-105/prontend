export interface TokenInfo {
  address: string;
  symbol: string;
  name: string;
  cmcId?: number;
  decimals: number;
  price?: number;
}

export interface TradeParams {
  side: 'buy' | 'sell';
  tokenMint: string;
  amountSol: number;   // для покупки
  percent?: number;    // для продажи (1-100)
}

export interface TradeQuoteResponse {
  inputAmount: string;
  outputAmount: string;
  priceImpact: number;
  fee: string;
  router: string;
  fee_bps: number;
  fee_amount_token: string;
  fee_amount_usd: string;
}

export interface TradeSubmitResponse {
  trade_id: string;
  status: string;
}
export interface TradeStatusResponse {
  status: 'pending' | 'success' | 'failed';
  txId?: string;
  error?: string;
  confirmations?: number;
  blockHash?: string;
  executionTimeMs?: number;
}