import { createAsyncThunk } from '@reduxjs/toolkit';
import { portfolioApi } from '@/entities/portfolio/model/api';
import { setPortfolio, setLoading, setError } from '../slices/portfolioSlice';
import { PortfolioData, Position, PortfolioSummary } from '@/entities/portfolio/model/types';

export const fetchPortfolio = createAsyncThunk(
  'portfolio/fetch',
  async (_, { dispatch }) => {
    dispatch(setLoading(true));
    try {
      const pnlData = await portfolioApi.getPnL();

      const positions: Position[] = pnlData.by_token.map(token => ({
        id: token.token_mint,
        tokenSymbol: token.symbol,
        tokenName: token.symbol,
        tokenAddress: token.token_mint,
        entryPrice: token.avg_buy_price_usd,
        currentPrice: token.current_price_usd,
        amount: token.amount,
        pnlPercent: token.pnl_percent,
        pnlAbsolute: token.unrealized_pnl_usd,
        isLong: true,
        valueStart: token.total_invested_usd,
        valueCurrent: token.current_value_usd,
        // заглушки для полей, отсутствующих в API
        takeProfit: undefined,
        stopLoss: undefined,
        leverage: 1,
        collateral: 0,
        liquidationPrice: 0,
        fundingRate: 0,
        fees: 0,
        age: '',
        size: 0,
        markPrice: 0,
      }));

      const summary: PortfolioSummary = {
        totalBalanceSol: pnlData.current_value_usd, // временно как USD
        totalBalanceUsd: pnlData.current_value_usd,
        pnlSol: pnlData.unrealized_pnl_usd,
        pnlPercent: pnlData.pnl_percent,
        positionsCount: pnlData.by_token.length,
        lossShield: {
          active: false,
          used: 0,
          limit: 0,
        },
      };

      const portfolioData: PortfolioData = {
        summary,
        positions,
      };

      dispatch(setPortfolio(portfolioData));
      return portfolioData;
    } catch (error: any) {
      dispatch(setError(error.message || 'Failed to fetch portfolio'));
      throw error;
    }
  }
);