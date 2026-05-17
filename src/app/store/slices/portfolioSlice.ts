import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PortfolioData, Position } from '@/entities/portfolio/model/types';

interface PortfolioState extends PortfolioData {
  loading: boolean;
  error: string | null;
}

const initialState: PortfolioState = {
  summary: {
    totalBalanceSol: 0,
    totalBalanceUsd: 0,
    pnlSol: 0,
    pnlPercent: 0,
    positionsCount: 0,
    lossShield: {
      active: false,
      used: 0,
      limit: 0,
    },
  },
  positions: [],
  loading: false,
  error: null,
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setPortfolio: (state, action: PayloadAction<PortfolioData>) => {
      state.summary = action.payload.summary;
      state.positions = action.payload.positions;
      state.loading = false;
      state.error = null;
    },
    addPosition: (state, action: PayloadAction<Position>) => {
      state.positions.push(action.payload);
      state.summary.positionsCount += 1;
      // Можно также пересчитать summary, но для моков оставим упрощённо
    },
    updatePosition: (state, action: PayloadAction<Position>) => {
      const index = state.positions.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.positions[index] = action.payload;
      }
    },
    removePosition: (state, action: PayloadAction<string>) => {
      state.positions = state.positions.filter(p => p.id !== action.payload);
      state.summary.positionsCount -= 1;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setPortfolio,
  addPosition,
  updatePosition,
  removePosition,
  setLoading,
  setError,
} = portfolioSlice.actions;
export default portfolioSlice.reducer;