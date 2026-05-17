import { apiClient } from '@/shared/lib/api-client';

export interface PortfolioPnLTokenEntry {
  token_mint: string;
  symbol: string;
  amount: number;
  avg_buy_price_usd: number;
  current_price_usd: number;
  current_value_usd: number;
  total_invested_usd: number;
  realized_pnl_usd: number;
  unrealized_pnl_usd: number;
  pnl_percent: number;
}

export interface PortfolioPnLResponse {
  current_value_usd: number;
  total_invested_usd: number;
  realized_pnl_usd: number;
  unrealized_pnl_usd: number;
  pnl_percent: number;
  by_token: PortfolioPnLTokenEntry[];
  price_status?: {
    redis_ok: boolean;
    missing_mints: string[];
  };
}

export const portfolioApi = {
  getPnL: (): Promise<PortfolioPnLResponse> => {
    return apiClient.request('/api/v1/portfolio/pnl', { method: 'GET' });
  },
};