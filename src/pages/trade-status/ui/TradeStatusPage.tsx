import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { Icon } from '@/shared/ui/icon/Icon';
import { BottomNavigation } from '@/shared/ui/bottom-navigation/BottomNavigation';
import { useTradeStatusPage } from '../model/useTradeStatusPage';
import styles from './TradeStatusPage.module.scss';

export const TradeStatusPage = () => {
  const { t } = useTranslation('trade-status');
  const { webApp, colorScheme } = useTelegram();
  const {
    tradeData,
    side,
    pollingFailed,
    errorMessage,
    handleCopyTx,
    handleViewExplorer,
    handleRefresh,
    handleRetry,
  } = useTradeStatusPage();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Если произошла ошибка при опросе – показываем карточку ошибки
  if (pollingFailed) {
    return (
      <div className={styles.page} data-theme={colorScheme}>
        <div className={styles.backgroundEffects}>
          <div className={styles.blob1} />
          <div className={styles.blob2} />
          <div className={styles.pulse} />
        </div>
        <header className={styles.header}>
          <h1>{t('title') || 'Trade Status'}</h1>
        </header>
        <main className={styles.main}>
          <div className={`${styles.errorCard} ${styles.metallicBg}`}>
            <Icon name="MdErrorOutline" size="xl" className={styles.errorIcon} />
            <h2>{t('failed') || 'Trade Failed'}</h2>
            <p>{errorMessage || t('defaultErrorMessage') || 'Transaction was rejected or timed out.'}</p>
            <div className={styles.errorActions}>
              <button className={styles.retryButton} onClick={handleRetry}>
                <Icon name="MdRefresh" />
                <span>{t('retry') || 'Try Again'}</span>
              </button>
              <button className={styles.secondaryButton} onClick={handleRefresh}>
                <span>{t('backToTrade') || 'Back to Trade'}</span>
              </button>
            </div>
          </div>
        </main>
        <BottomNavigation />
      </div>
    );
  }

  // Нормальный рендеринг процесса выполнения (как было)
  return (
    <div className={styles.page} data-theme={colorScheme}>
      <div className={styles.backgroundEffects}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.pulse} />
      </div>
      <div className={styles.networkNodes}>
        <div className={styles.node} />
        <div className={styles.node} />
        <div className={styles.node} />
        <div className={styles.node} />
      </div>
      <header className={styles.header}>
        <h1>{t('title') || 'Trade Status'}</h1>
      </header>
      <main className={styles.main}>
        <div className={`${styles.processingCard} ${styles.metallicBg}`}>
          <div className={styles.glow} />
          <div className={styles.content}>
            <div className={styles.spinnerContainer}>
              <div className={styles.outerRing} />
              <div className={styles.animatedRing} />
              <div className={styles.iconBox}>
                <Icon name="MdSwapHoriz" className={styles.spinnerIcon} />
              </div>
              <div className={styles.pulsingDot} />
            </div>
            <div className={styles.statusText}>
              <h2>{t('executing') || 'Executing Trade'}</h2>
              <p>{t('submitting') || 'Submitting transaction to the blockchain network'}</p>
            </div>
            <div className={styles.divider} />
            <div className={styles.statusDetails}>
              <div className={styles.status}>
                <span>{t('status') || 'Status:'}</span>
                <span className={styles.statusBadge}>{t('processing') || 'Processing'}</span>
              </div>
              <div className={styles.jitoBadge}>
                <Icon name="MdBolt" size="sm" />
                <span>{t('viaJito') || 'via Jito bundle'}</span>
              </div>
            </div>
          </div>
        </div>
        <div className={`${styles.detailsCard} ${styles.metallicBg}`}>
          <div className={styles.detailRow}>
            <span className={styles.label}>{t('token') || 'Token'}</span>
            <div className={styles.value}>
              <div className={styles.tokenIcon}>{tradeData.tokenSymbol?.charAt(0) || '?'}</div>
              <span className={styles.tokenSymbol}>{tradeData.tokenSymbol}</span>
            </div>
          </div>
          <div className={styles.divider} />
          <div className={styles.detailRow}>
            <span className={styles.label}>{t('amount') || 'Amount'}</span>
            <span className={styles.cryptoValue}>{tradeData.inputAmount?.toFixed(6)} SOL</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.detailRow}>
            <span className={styles.label}>{t('estimatedReceived') || 'Estimated Received'}</span>
            <span className={styles.cryptoValue}>{tradeData.outputAmount?.toFixed(6)} {tradeData.tokenSymbol}</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.detailRow}>
            <span className={styles.label}>{t('slippage') || 'Slippage Tolerance'}</span>
            <span className={styles.slippageBadge}>{tradeData.slippage}</span>
          </div>
        </div>
        <div className={`${styles.txCard} ${styles.metallicBg}`}>
          <div className={styles.txInfo}>
            <span className={styles.txLabel}>{t('txId') || 'Transaction ID'}</span>
            <span className={styles.txHash}>{tradeData.txId}</span>
          </div>
          <button className={styles.copyButton} onClick={handleCopyTx}>
            <Icon name="MdContentCopy" size="sm" />
            <span>{t('copy') || 'Copy'}</span>
          </button>
        </div>
        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <span>{t('confirmation') || 'Blockchain Confirmation'}</span>
            <span className={styles.pending}>{t('pending') || 'Pending...'}</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} />
          </div>
        </div>
        <div className={styles.infoMessage}>
          <p>
            {t('infoMessage') || 'Transaction is being processed. This usually takes 10-30 seconds.'}
            <span className={styles.smallNote}>
              {t('doNotClose') || 'Do not close the app while transaction is pending'}
            </span>
          </p>
        </div>
        <div className={styles.actions}>
          <button className={styles.actionButton} onClick={handleViewExplorer}>
            <Icon name="MdOpenInNew" />
            <span>{t('viewExplorer') || 'View on Explorer'}</span>
          </button>
          <button className={styles.actionButton} onClick={handleRefresh}>
            <Icon name="MdRefresh" />
            <span>{t('refresh') || 'Refresh Status'}</span>
          </button>
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
};