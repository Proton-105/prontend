import { apiClient } from '@/shared/lib/api-client';

export interface WalletCurrentResponse {
  hasWallet: boolean;
  isActive: boolean;
  walletId: number;
  walletAddress: string;
  source: string;
}

export interface WalletListItem {
  id: number;
  address: string;
  is_active: boolean;
  created_at: string;
  origin: string;
  label: string;
}

export interface WalletListResponse {
  wallets: WalletListItem[];
}

export interface SetActiveWalletRequest {
  wallet_id: number;
}

export interface WithdrawRequest {
  token_mint: string;
  amount: string;
  destination: string;
  client_id?: string;
}

export interface WithdrawSuccessResponse {
  status: string;
  tx_signature: string;
  token_mint: string;
  amount: string;
  destination: string;
  fee_paid_sol: string;
  created_at: string;
}

export const walletApi = {
  getCurrent: (): Promise<WalletCurrentResponse> =>
    apiClient.request('/api/v1/wallet/current', { method: 'GET' }),

  list: (): Promise<WalletListResponse> =>
    apiClient.request('/api/v1/wallet/list', { method: 'GET' }),

  setActive: (walletId: number): Promise<{ status: string; message: string; active_wallet: { id: number; address: string } }> =>
    apiClient.request('/api/v1/wallet/set_active', {
      method: 'POST',
      body: JSON.stringify({ wallet_id: walletId }),
    }),

  createGenerated: (): Promise<{ walletAddress: string; hasWallet: boolean; created: boolean }> =>
    apiClient.request('/api/v1/wallet/create_generated', { method: 'POST' }),

  importPrivateKey: (privateKeyBase58: string): Promise<{ walletAddress: string; hasWallet: boolean }> =>
    apiClient.request('/api/v1/wallet/import_pk', {
      method: 'POST',
      body: JSON.stringify({ privateKeyBase58 }),
    }),

  withdraw: (params: WithdrawRequest): Promise<WithdrawSuccessResponse> =>
    apiClient.request('/api/v1/wallet/withdraw', {
      method: 'POST',
      body: JSON.stringify(params),
    }),
};