import { createAsyncThunk } from '@reduxjs/toolkit';
import { walletApi, WithdrawRequest } from '@/entities/wallet/model/api';
import { portfolioApi } from '@/entities/portfolio/model/api';
import { setWallet, setBalanceUsd, setLoading, setError, setWalletsList } from '../slices/walletSlice';

// Получение текущего кошелька и баланса из портфеля
export const fetchCurrentWallet = createAsyncThunk(
  'wallet/fetchCurrent',
  async (_, { dispatch }) => {
    dispatch(setLoading(true));
    try {
      // 1. Получаем информацию о текущем кошельке
      const walletData = await walletApi.getCurrent();
      dispatch(setWallet({
        address: walletData.walletAddress,
        walletId: walletData.walletId,
        source: walletData.source,
        hasWallet: walletData.hasWallet,
        isActive: walletData.isActive,
      }));

      // 2. Получаем PnL портфеля (там есть current_value_usd)
      if (walletData.hasWallet && walletData.isActive) {
        try {
          const pnlData = await portfolioApi.getPnL();
          const balanceUsd = pnlData.current_value_usd;
          dispatch(setBalanceUsd(balanceUsd));
        } catch (pnlError) {
          console.warn('Failed to fetch portfolio PnL for balance', pnlError);
          dispatch(setBalanceUsd(0));
        }
      } else {
        dispatch(setBalanceUsd(0));
      }
    } catch (error) {
      dispatch(setError(error instanceof Error ? error.message : 'Failed to fetch wallet'));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }
);

// Получение списка всех кошельков пользователя
export const fetchWalletsList = createAsyncThunk(
  'wallet/fetchList',
  async (_, { dispatch }) => {
    try {
      const data = await walletApi.list();
      dispatch(setWalletsList(data.wallets));
      return data.wallets;
    } catch (error) {
      console.error('Failed to fetch wallets list', error);
      throw error;
    }
  }
);

// Смена активного кошелька
export const setActiveWallet = createAsyncThunk(
  'wallet/setActive',
  async (walletId: number, { dispatch }) => {
    await walletApi.setActive(walletId);
    // После смены обновляем текущий кошелёк и баланс
    await dispatch(fetchCurrentWallet());
    return walletId;
  }
);
export const createGeneratedWallet = createAsyncThunk(
  'wallet/createGenerated',
  async (_, { dispatch }) => {
    dispatch(setLoading(true));
    try {
      const data = await walletApi.createGenerated();
      // После создания получаем кошелек, нужно обновить состояние
      // И сразу сделать активным? create_generated уже делает активным.
      dispatch(setWallet({
        address: data.walletAddress,
        walletId: 0, // в ответе нет walletId, но он есть в getCurrent, можно вызвать fetchCurrentWallet
        source: 'generated',
        hasWallet: data.hasWallet,
        isActive: true,
      }));
      return data;
    } catch (error) {
      dispatch(setError(error instanceof Error ? error.message : 'Failed to create wallet'));
      console.error('Failed to fetch wallets list', error);
      throw error;
    }
  }
);
// Создание нового кошелька (генерируемый)
export const createNewWallet = createAsyncThunk(
  'wallet/createNew',
  async (_, { dispatch }) => {
    const data = await walletApi.createGenerated();
    await dispatch(fetchCurrentWallet()); // обновляем текущий кошелёк
    await dispatch(fetchWalletsList());   // обновляем список
    return data;
  }
);

// Импорт приватного ключа (создание кошелька по ключу)
export const importPrivateKey = createAsyncThunk(
  'wallet/importPrivateKey',
  async (privateKeyBase58: string, { dispatch }) => {
    const data = await walletApi.importPrivateKey(privateKeyBase58);
    await dispatch(fetchCurrentWallet());
    await dispatch(fetchWalletsList());
    return data;
  }
);

// Вывод средств
export const withdrawFunds = createAsyncThunk(
  'wallet/withdraw',
  async (params: WithdrawRequest, { dispatch }) => {
    const data = await walletApi.withdraw(params);
    // После вывода обновляем баланс (можно перезапросить портфель)
    await dispatch(fetchCurrentWallet());
    return data;
  }
);