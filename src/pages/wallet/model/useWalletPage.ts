import { useEffect, useState, useCallback, useRef } from 'react';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { fetchTransactionHistory } from '@/app/store/thunks/transactionThunks';
import { fetchWalletsList, setActiveWallet, withdrawFunds, createNewWallet } from '@/app/store/thunks/walletThunks';
import { WithdrawRequest } from '@/entities/wallet/model/api';

const SOL_PRICE_USD = 180;

export const useWalletPage = () => {
  const { webApp } = useTelegram();
  const dispatch = useAppDispatch();
  const { address, balanceUsd, wallets, isActive } = useAppSelector(state => state.wallet);
  const { history: transactions, loading: historyLoading } = useAppSelector(state => state.transactions);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawDestination, setWithdrawDestination] = useState('');
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [switchModalOpen, setSwitchModalOpen] = useState(false);

  // Флаг для предотвращения повторных загрузок
  const hasLoadedData = useRef(false);

  useEffect(() => {
    if (!hasLoadedData.current) {
      hasLoadedData.current = true;
      dispatch(fetchTransactionHistory());
      dispatch(fetchWalletsList());
    }
  }, [dispatch]);

  const balanceSol = balanceUsd / SOL_PRICE_USD;
  const shortAddress = address ? `${address.slice(0, 4)}...${address.slice(-4)}` : 'Loading...';
  const totalWallets = wallets.length;
  const totalBalanceSol = balanceSol;

  const formatTimeAgo = (timestamp: number) => {
    const hours = Math.floor((Date.now() - timestamp) / (60 * 60 * 1000));
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  };

  const handleDeposit = useCallback(() => {
    if (address) {
      navigator.clipboard.writeText(address);
      webApp?.HapticFeedback.notificationOccurred('success');
      webApp?.showAlert('Address copied to clipboard');
    } else {
      webApp?.showAlert('No active wallet');
    }
  }, [address, webApp]);

  const handleWithdraw = useCallback(() => {
    setWithdrawModalOpen(true);
  }, []);

  const handleWithdrawSubmit = useCallback(async () => {
    if (!withdrawAmount || !withdrawDestination) {
      webApp?.showAlert('Please fill in amount and destination');
      return;
    }
    const amountNum = parseFloat(withdrawAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      webApp?.showAlert('Invalid amount');
      return;
    }
    setWithdrawLoading(true);
    try {
      const params: WithdrawRequest = {
        token_mint: 'So11111111111111111111111111111111111111112', // SOL mint
        amount: withdrawAmount,
        destination: withdrawDestination,
      };
      await dispatch(withdrawFunds(params)).unwrap();
      webApp?.HapticFeedback.notificationOccurred('success');
      webApp?.showAlert('Withdrawal submitted successfully');
      setWithdrawModalOpen(false);
      setWithdrawAmount('');
      setWithdrawDestination('');
    } catch (err: any) {
      webApp?.HapticFeedback.notificationOccurred('error');
      webApp?.showAlert(err.message || 'Withdrawal failed');
    } finally {
      setWithdrawLoading(false);
    }
  }, [withdrawAmount, withdrawDestination, dispatch, webApp]);

  const handleSwitch = useCallback(() => {
    setSwitchModalOpen(true);
  }, []);

  const handleSwitchWallet = useCallback(async (walletId: number) => {
    try {
      await dispatch(setActiveWallet(walletId)).unwrap();
      webApp?.HapticFeedback.notificationOccurred('success');
      setSwitchModalOpen(false);
    } catch (err: any) {
      webApp?.HapticFeedback.notificationOccurred('error');
      webApp?.showAlert('Failed to switch wallet');
    }
  }, [dispatch, webApp]);

  const handleCreateNewWallet = useCallback(async () => {
    try {
      await dispatch(createNewWallet()).unwrap();
      webApp?.HapticFeedback.notificationOccurred('success');
      webApp?.showAlert('New wallet created');
      // после создания обновим список
      dispatch(fetchWalletsList());
    } catch (err: any) {
      webApp?.HapticFeedback.notificationOccurred('error');
      webApp?.showAlert(err.message || 'Failed to create wallet');
    }
  }, [dispatch, webApp]);

  const handleManageWallets = useCallback(() => {
    webApp?.HapticFeedback.impactOccurred('light');
    // можно открыть модалку с управлением
    webApp?.showAlert('Manage wallets feature coming soon');
  }, [webApp]);

  const handleNotification = useCallback(() => {
    webApp?.HapticFeedback.impactOccurred('light');
    webApp?.showAlert('Notifications coming soon');
  }, [webApp]);

  const recentTransactions = transactions.slice(0, 2).map(tx => ({
    id: tx.id,
    type: tx.type,
    tokenSymbol: tx.tokenSymbol,
    amount: tx.type === 'buy' ? tx.amount : -tx.amount,
    timestamp: tx.timestamp,
    txId: tx.txId,
  }));

  return {
    address: shortAddress,
    balanceSol,
    totalWallets,
    totalBalanceSol,
    transactions: recentTransactions,
    withdrawModalOpen,
    withdrawAmount,
    setWithdrawAmount,
    withdrawDestination,
    setWithdrawDestination,
    withdrawLoading,
    switchModalOpen,
    setSwitchModalOpen,
    wallets,
    setWithdrawModalOpen,        // добавлен
    handleDeposit,
    handleWithdraw,
    handleWithdrawSubmit,
    handleSwitch,
    handleSwitchWallet,
    handleCreateNewWallet,
    handleManageWallets,
    handleNotification,
    formatTimeAgo,
  };
};