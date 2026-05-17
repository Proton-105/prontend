import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiClient } from '@/shared/lib/api-client';
import { Transaction } from '@/entities/transaction/model/types';

export const fetchTransactionHistory = createAsyncThunk(
  'transactions/fetchHistory',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.request<{
        items: any[];
        page: number;
        page_size: number;
        total: number;
        has_more: boolean;
      }>('/api/v1/trade/history', { method: 'GET' });

      // Преобразуем в нужный формат
      const transactions: Transaction[] = response.items.map(item => ({
        id: item.id,
        type: item.side === 'buy' ? 'buy' : 'sell',
        tokenSymbol: item.token_symbol,
        tokenAddress: item.token_mint,
        amount: parseFloat(item.amount_pay || item.amount),
        price: parseFloat(item.price_usd),
        timestamp: new Date(item.created_at).getTime(),
        txId: item.tx_signature,
        status: 'completed',
      }));
      return transactions;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);