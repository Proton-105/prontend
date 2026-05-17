import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Transaction } from '@/entities/transaction/model/types';
import { TradeParams } from '@/entities/trade/model/types';
import { fetchTransactionHistory } from '../thunks/transactionThunks';

interface TransactionsState {
  history: Transaction[];
  currentTrade: TradeParams | null;
  loading: boolean;
  error: string | null;
}

const initialState: TransactionsState = {
  history: [],
  currentTrade: null,
  loading: false,
  error: null,
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.history.unshift(action.payload);
    },
    setCurrentTrade: (state, action: PayloadAction<TradeParams | null>) => {
      state.currentTrade = action.payload;
    },
    clearCurrentTrade: (state) => {
      state.currentTrade = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactionHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactionHistory.fulfilled, (state, action) => {
        state.history = action.payload;
        state.loading = false;
      })
      .addCase(fetchTransactionHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  addTransaction,
  setCurrentTrade,
  clearCurrentTrade,
  setLoading,
  setError,
} = transactionsSlice.actions;
export default transactionsSlice.reducer;