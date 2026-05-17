import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WalletListItem } from '@/entities/wallet/model/api';

interface WalletState {
  address: string | null;
  walletId: number | null;
  source: string | null;
  hasWallet: boolean;
  isActive: boolean;
  balanceUsd: number;      // баланс в USD (из портфеля)
  loading: boolean;
  error: string | null;
  wallets: WalletListItem[];
}

const initialState: WalletState = {
  address: null,
  walletId: null,
  source: null,
  hasWallet: false,
  isActive: false,
  balanceUsd: 0,
  loading: false,
  error: null,
  wallets: [],
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setWallet: (state, action: PayloadAction<{
      address: string;
      walletId: number;
      source: string;
      hasWallet: boolean;
      isActive: boolean;
    }>) => {
      state.address = action.payload.address;
      state.walletId = action.payload.walletId;
      state.source = action.payload.source;
      state.hasWallet = action.payload.hasWallet;
      state.isActive = action.payload.isActive;
      state.loading = false;
      state.error = null;
    },
    setBalanceUsd: (state, action: PayloadAction<number>) => {
      state.balanceUsd = action.payload;
    },
    setWalletsList: (state, action: PayloadAction<WalletListItem[]>) => {
      state.wallets = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearWallet: (state) => {
      state.address = null;
      state.walletId = null;
      state.source = null;
      state.hasWallet = false;
      state.isActive = false;
      state.balanceUsd = 0;
      state.wallets = [];
    },
  },
});

export const { setWallet, setBalanceUsd, setWalletsList, setLoading, setError, clearWallet } = walletSlice.actions;
export default walletSlice.reducer;