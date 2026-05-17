import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { Icon } from '@/shared/ui/icon/Icon';
import { BottomNavigation } from '@/shared/ui/bottom-navigation/BottomNavigation';
import { useTradeSuccessPage } from '../model/useTradeSuccessPage';
import styles from './TradeSuccessPage.module.scss';

export const TradeSuccessPage = () => {
  const { t } = useTranslation('trade-success');
  const { colorScheme } = useTelegram();
  const {
    tradeData,
    side,
    handleViewPosition,
    handleBuyMore,
    handleViewExplorer,
    handleShare,
  } = useTradeSuccessPage();

  const isBuy = side === 'buy';

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className={styles.page} data-theme={colorScheme}>
      {/* Confetti Effects */}
      <div className={styles.confettiContainer}>
        {[...Array(9)].map((_, i) => (
          <div
            key={i}
            className={styles.confetti}
            style={{
              left: `${(i + 1) * 10}%`,
              animationDelay: `${i * 0.5}s`,
              background: i % 2 === 0 ? '#22c55e' : '#71797E',
            }}
          />
        ))}
      </div>

      {/* Background Effects */}
      <div className={styles.backgroundEffects}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.pulse} />
      </div>

      {/* Header */}
      <header className={styles.header}>
        <h1>{t('title')}</h1>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Success Celebration Card */}
        <div className={`${styles.successCard} ${styles.metallicBg}`}>
          <div className={styles.glow} />
          <div className={styles.content}>
            {/* Status Badge */}
            <div className={styles.statusBadge}>
              <span className={styles.statusDot}>
                <span className={styles.ping} />
                <span className={styles.dot} />
              </span>
              <span className={styles.statusText}>{t('status')}</span>
            </div>

            {/* Success Message */}
            <div className={styles.message}>
              <div className={styles.icons}>
                <div className={styles.tokenIcon}>
                  {tradeData.tokenSymbol.charAt(0)}
                </div>
                {isBuy ? (
                  <div className={styles.successIcon}>
                    <Icon name="MdTrendingUp" className={styles.trendIcon} />
                  </div>
                ) : (
                  <div className={styles.sellIcon}>
                    <Icon name="MdTrendingDown" className={styles.trendIcon} />
                  </div>
                )}
              </div>
              <h2 className={styles.title}>
                {isBuy
                  ? t('youBought', { amount: tradeData.outputAmount.toFixed(6), symbol: tradeData.tokenSymbol })
                  : t('youSold', { amount: tradeData.outputAmount.toFixed(6), symbol: tradeData.tokenSymbol })}
              </h2>
              <p className={`${styles.spent} ${isBuy ? styles.buySpent : styles.sellSpent}`}>
                {isBuy
                  ? t('spent', { amount: tradeData.inputAmount.toFixed(6) })
                  : t('received', { amount: tradeData.inputAmount.toFixed(6) })}
              </p>
            </div>
          </div>
        </div>

        {/* Trade Details Card */}
        <div className={`${styles.detailsCard} ${styles.metallicBg}`}>
          <div className={styles.detailRow}>
            <span className={styles.label}>{t('entryPrice')}</span>
            <span className={styles.value}>{tradeData.entryPrice.toFixed(8)} SOL</span>
          </div>
          <div className={styles.divider} />

          <div className={styles.detailRow}>
            <span className={styles.label}>{t('block')}</span>
            <span className={styles.blockBadge}>{tradeData.block}</span>
          </div>
          <div className={styles.divider} />

          <div className={styles.detailRow}>
            <span className={styles.label}>{t('slippage')}</span>
            <div className={styles.slippageInfo}>
              <span className={styles.value}>{tradeData.slippage}</span>
              <span className={styles.saved}>{t('saved', { amount: tradeData.saved })}</span>
            </div>
          </div>
          <div className={styles.divider} />

          <div className={styles.detailRow}>
            <span className={styles.label}>{t('executionTime')}</span>
            <div className={styles.executionInfo}>
              <Icon name="MdBolt" className={styles.boltIcon} />
              <span className={styles.value}>{tradeData.executionTime}</span>
            </div>
          </div>
        </div>

        {/* Smart Exit Card */}
        <div className={`${styles.smartExitCard} ${styles.metallicBg}`}>
          <div className={styles.cardHeader}>
            <div className={styles.headerLeft}>
              <div className={styles.activeDot} />
              <span className={styles.headerTitle}>{t('smartExit')}</span>
            </div>
            <div className={styles.autoBadge}>{t('auto')}</div>
          </div>

          <div className={styles.exitGrid}>
            <div className={styles.exitItem}>
              <span className={styles.exitLabel}>{t('takeProfit')}</span>
              <div className={styles.exitValue}>
                <span className={styles.percentage}>{tradeData.takeProfit}</span>
                <div className={styles.exitIcon}>
                  <Icon name="MdTrendingUp" className={styles.profitIcon} />
                </div>
              </div>
              <span className={styles.exitNote}>{t('autoSellTarget')}</span>
            </div>
            <div className={styles.exitItem}>
              <span className={styles.exitLabel}>{t('stopLoss')}</span>
              <div className={styles.exitValue}>
                <span className={styles.percentage}>{tradeData.stopLoss}</span>
                <div className={styles.exitIcon}>
                  <Icon name="MdTrendingDown" className={styles.lossIcon} />
                </div>
              </div>
              <span className={styles.exitNote}>{t('autoSellLoss')}</span>
            </div>
          </div>

          <div className={styles.positionId}>
            <span className={styles.idLabel}>{t('positionId')}</span>
            <span className={styles.idValue}>{tradeData.positionId}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className={styles.actionGrid}>
          <button className={styles.secondaryButton} onClick={handleViewPosition}>
            <Icon name="MdVisibility" />
            <span>{t('viewPosition')}</span>
          </button>
          <button className={styles.primaryButton} onClick={handleBuyMore}>
            <Icon name="MdAdd" />
            <span>{t('buyMore')}</span>
          </button>
        </div>

        {/* Quick Actions */}
        <div className={styles.quickActions}>
          <button className={styles.quickAction} onClick={handleViewExplorer}>
            <Icon name="MdOpenInNew" />
            <span>{t('viewExplorer')}</span>
          </button>
          <button className={styles.quickAction} onClick={handleShare}>
            <Icon name="MdShare" />
            <span>{t('share')}</span>
          </button>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};