export interface Position {
  id: string;               // token_mint
  tokenSymbol: string;
  tokenName: string;
  tokenAddress: string;
  cmcId?: number;
  entryPrice: number;
  currentPrice: number;
  amount: number;
  pnlPercent: number;
  pnlAbsolute: number;
  takeProfit?: number;
  stopLoss?: number;
  isLong: boolean;
  valueStart: number;       // в USD
  valueCurrent: number;     // в USD
  leverage: number;
  collateral: number;
  liquidationPrice: number;
  fundingRate: number;
  fees: number;
  age: string;
  size: number;
  markPrice: number;
}

export interface PortfolioSummary {
  totalBalanceSol: number;  // временно содержит USD (для совместимости)
  totalBalanceUsd: number;
  pnlSol: number;           // временно содержит USD
  pnlPercent: number;
  positionsCount: number;
  lossShield: {
    active: boolean;
    used: number;
    limit: number;
  };
}

export interface PortfolioData {
  summary: PortfolioSummary;
  positions: Position[];
}