export type TransactionType = 'buy' | 'sell';

export interface Transaction {
  id: string;
  type: TransactionType;
  tokenSymbol: string;
  tokenAddress: string;
  amount: number; // в SOL или токенах
  price: number;
  timestamp: number;
  txId: string;
  status: 'pending' | 'completed' | 'failed';
  
}