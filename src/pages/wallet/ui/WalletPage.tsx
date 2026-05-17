import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/shared/ui/icon/Icon';
import { BottomNavigation } from '@/shared/ui/bottom-navigation/BottomNavigation';
import { useWalletPage } from '../model/useWalletPage';
import styles from './WalletPage.module.scss';

export const WalletPage: React.FC = () => {
  const { t } = useTranslation('wallet');
  const {
    address,
    balanceSol,
    totalWallets,
    totalBalanceSol,
    transactions,
    withdrawModalOpen,
    withdrawAmount,
    setWithdrawAmount,
    withdrawDestination,
    setWithdrawDestination,
    withdrawLoading,
    switchModalOpen,
    setSwitchModalOpen,
    wallets,
    handleDeposit,
    handleWithdraw,
    handleWithdrawSubmit,
    handleSwitch,
    handleSwitchWallet,
    handleManageWallets,
    handleNotification,
    setWithdrawModalOpen,
    formatTimeAgo,
  } = useWalletPage();

  // Закрытие модалок по Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (withdrawModalOpen) setWithdrawModalOpen(false);
        if (switchModalOpen) setSwitchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [withdrawModalOpen, switchModalOpen, setWithdrawModalOpen, setSwitchModalOpen]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>{t('title')}</h1>
        <button onClick={handleNotification}>
          <Icon name="MdNotifications" size={20} />
        </button>
      </header>

      <main className={styles.main}>
        {/* Active Wallet Card */}
        <div className={styles.activeWalletCard}>
          <div className={styles.pattern} />
          <div className={styles.walletHeader}>
            <div>
              <p className={styles.label}>{t('activeWallet')}</p>
              <div className={styles.nameRow}>
                <h3 className={styles.walletName}>{t('mainWallet')}</h3>
                <span className={styles.addressBadge}>{address}</span>
              </div>
            </div>
            <div className={styles.iconWrapper}>
              <Icon name="MdAccountBalanceWallet" className={styles.icon} />
            </div>
          </div>

          <div className={styles.balanceSection}>
            <p className={styles.balance}>
              {balanceSol.toFixed(2)} <span className={styles.currency}>SOL</span>
            </p>
            <p className={styles.usdValue}>≈ ${(balanceSol * 180).toFixed(2)} USD</p>
          </div>

          <div className={styles.trend}>
            <div className={styles.trendBadge}>
              <Icon name="MdTrendingUp" className={styles.trendIcon} />
              <span className={styles.trendValue}>+2.4%</span>
            </div>
            <span className={styles.trendLabel}>Today</span>
          </div>
        </div>

        <div className={styles.summaryStrip}>
          <div className={styles.item}>
            <Icon name="MdAccountBalanceWallet" className={styles.itemIcon} />
            <p className={styles.itemText}>
              {t('totalWallets')} <span className={styles.itemValue}>{totalWallets}</span>
            </p>
          </div>
          <div className={styles.item}>
            <Icon name="MdAccountBalance" className={styles.itemIcon} />
            <p className={styles.itemText}>
              {t('totalBalance')} <span className={styles.itemValue}>{totalBalanceSol.toFixed(2)} SOL</span>
            </p>
          </div>
        </div>

        <div className={styles.actionsGrid}>
          <button className={styles.actionButton} onClick={handleDeposit}>
            <div className={styles.actionIconWrapper}>
              <Icon name="MdArrowDownward" className={styles.actionIcon} />
            </div>
            <span className={styles.actionLabel}>{t('deposit')}</span>
          </button>

          <button className={styles.actionButton} onClick={handleWithdraw}>
            <div className={styles.actionIconWrapper}>
              <Icon name="MdArrowUpward" className={styles.actionIcon} />
            </div>
            <span className={styles.actionLabel}>{t('withdraw')}</span>
          </button>

          <button className={styles.actionButton} onClick={handleSwitch}>
            <div className={styles.actionIconWrapper}>
              <Icon name="MdSwapHoriz" className={styles.actionIcon} />
            </div>
            <span className={styles.actionLabel}>{t('switch')}</span>
          </button>
        </div>

        <button className={styles.manageButton} onClick={handleManageWallets}>
          <Icon name="MdSettings" className={styles.manageIcon} />
          <span className={styles.manageText}>{t('manageWallets')}</span>
        </button>

        <div className={styles.transactionsSection}>
          <div className={styles.sectionHeader}>
            <h3>{t('recentTransactions')}</h3>
            <span className={styles.todayTag}>{t('today')}</span>
          </div>

          <div className={styles.transactionsList}>
            {transactions.map((tx) => {
              const isDeposit = tx.type === 'buy';
              return (
                <div key={tx.id} className={styles.transactionItem}>
                  <div className={styles.left}>
                    <div className={styles.iconBox}>
                      <Icon
                        name={isDeposit ? 'MdArrowDownward' : 'MdArrowUpward'}
                        className={isDeposit ? styles.iconDeposit : styles.iconWithdraw}
                      />
                    </div>
                    <div className={styles.info}>
                      <p>{isDeposit ? t('depositLabel') : t('withdrawalLabel')}</p>
                      <p className={styles.meta}>
                        {isDeposit ? t('from') : t('to')} {tx.txId.slice(0, 4)}...{tx.txId.slice(-4)}
                      </p>
                    </div>
                  </div>
                  <div className={styles.right}>
                    <p className={isDeposit ? styles.amountDeposit : styles.amountWithdraw}>
                      {isDeposit ? '+' : '-'}{Math.abs(tx.amount).toFixed(2)} SOL
                    </p>
                    <p className={styles.time}>{formatTimeAgo(tx.timestamp)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.securityFooter}>
          <div className={styles.shieldIcon}>
            <Icon name="MdShield" className={styles.icon} />
          </div>
          <p>{t('securityMessage')}</p>
        </div>
      </main>

      {/* Модалка вывода */}
      {withdrawModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setWithdrawModalOpen(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <h3>{t('withdraw')}</h3>
            <input
              type="text"
              placeholder={t('amountSol')}
              value={withdrawAmount}
              onChange={e => setWithdrawAmount(e.target.value)}
              disabled={withdrawLoading}
            />
            <input
              type="text"
              placeholder={t('destinationAddress')}
              value={withdrawDestination}
              onChange={e => setWithdrawDestination(e.target.value)}
              disabled={withdrawLoading}
            />
            <div className={styles.modalActions}>
              <button onClick={() => setWithdrawModalOpen(false)} disabled={withdrawLoading}>
                {t('cancel')}
              </button>
              <button onClick={handleWithdrawSubmit} disabled={withdrawLoading}>
                {withdrawLoading ? t('processing') : t('confirm')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Модалка переключения кошелька */}
      {switchModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setSwitchModalOpen(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <h3>{t('switchWallet')}</h3>
            <div className={styles.walletList}>
              {wallets.map(w => (
                <button
                  key={w.id}
                  onClick={() => handleSwitchWallet(w.id)}
                  className={`${styles.walletOption} ${w.is_active ? styles.activeWalletOption : ''}`}
                >
                  <span className={styles.walletAddress}>
                    {w.address.slice(0, 6)}...{w.address.slice(-4)}
                  </span>
                  {w.is_active && <span className={styles.activeBadge}>{t('active')}</span>}
                </button>
              ))}
            </div>
            <button onClick={() => setSwitchModalOpen(false)} className={styles.cancelButton}>
              {t('cancel')}
            </button>
          </div>
        </div>
      )}

      <BottomNavigation />
    </div>
  );
};