// src/pages/position-details/ui/PositionDetailsPage.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/shared/ui/icon/Icon';
import { BottomNavigation } from '@/shared/ui/bottom-navigation/BottomNavigation';
import { usePositionDetailsPage } from '../model/usePositionDetailsPage';
import styles from './PositionDetailsPage.module.scss';

export const PositionDetailsPage: React.FC = () => {
  const { t } = useTranslation('position-details');
  const {
    position,
    loading,
    colorScheme,
    handleBack,
    handleClosePosition,
    handleAddToPosition,
    handleToggleTakeProfit,
    handleToggleStopLoss,
    handleModifySmartExit,
  } = usePositionDetailsPage();

  if (loading) {
    return (
      <div className={styles.loadingContainer} data-theme={colorScheme}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (!position) {
    return (
      <div className={styles.errorContainer} data-theme={colorScheme}>
        <Icon name="MdError" className={styles.errorIcon} />
        <p>{t('positionNotFound')}</p>
        <button className={styles.backButton} onClick={handleBack}>
          {t('goBack')}
        </button>
      </div>
    );
  }

  const isProfit = position.pnlPercent > 0;
  const pnlClass = isProfit ? styles.profit : styles.loss;
  const pnlSign = isProfit ? '+' : '';

  return (
    <div className={styles.page} data-theme={colorScheme}>
      {/* Header */}
      <header className={styles.header}>
        <button className={styles.backButton} onClick={handleBack}>
          <Icon name="MdChevronLeft" size={28} />
        </button>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>
            {position.tokenSymbol} / SOL
          </h1>
          <span className={styles.subtitle}>{t('perpetual')}</span>
        </div>
        <button className={styles.moreButton}>
          <Icon name="MdMoreHoriz" size={24} />
        </button>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Performance Card */}
        <section className={`${styles.performanceCard} ${styles.metallicBg}`}>
          <div className={styles.glow} />
          <div className={styles.content}>
            <p className={styles.label}>{t('totalPositionValue')}</p>
            <div className={styles.valueRow}>
              <span className={styles.value}>{position.valueCurrent.toFixed(2)} SOL</span>
            </div>
            <div className={styles.usdRow}>
              <span className={styles.usdValue}>
                ≈ ${(position.valueCurrent * 180).toFixed(2)}
              </span>
              <div className={`${styles.pnlBadge} ${pnlClass}`}>
                <Icon
                  name={isProfit ? 'MdTrendingUp' : 'MdTrendingDown'}
                  size={16}
                />
                <span>{pnlSign}{position.pnlPercent.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className={styles.metricsGrid}>
            <div className={styles.metric}>
              <span className={styles.metricLabel}>{t('pnl')}</span>
              <span className={`${styles.metricValue} ${pnlClass}`}>
                {pnlSign}{position.pnlAbsolute.toFixed(2)} SOL
              </span>
            </div>
            <div className={styles.metric}>
              <span className={styles.metricLabel}>{t('fees')}</span>
              <span className={styles.metricValue}>{position.fees.toFixed(3)} SOL</span>
            </div>
            <div className={styles.metric}>
              <span className={styles.metricLabel}>{t('age')}</span>
              <span className={styles.metricValue}>{position.age}</span>
            </div>
          </div>
        </section>

        {/* Price Grid */}
        <section className={styles.priceGrid}>
          <div className={styles.priceCard}>
            <span className={styles.priceLabel}>{t('entry')}</span>
            <span className={styles.priceValue}>${position.entryPrice.toFixed(8)}</span>
          </div>
          <div className={`${styles.priceCard} ${styles.markCard}`}>
            <span className={styles.priceLabel}>{t('mark')}</span>
            <span className={styles.priceValue}>${position.markPrice.toFixed(8)}</span>
          </div>
          <div className={styles.priceCard}>
            <span className={styles.priceLabel}>{t('size')}</span>
            <span className={styles.priceValue}>{position.size.toLocaleString()}</span>
          </div>
        </section>

        {/* Smart Exit Card */}
        <section className={`${styles.smartExitCard} ${styles.metallicBg}`}>
          <div className={styles.cardHeader}>
            <div className={styles.headerLeft}>
              <Icon name="MdAdsClick" className={styles.accentIcon} />
              <h3>{t('smartExit')}</h3>
            </div>
            <button className={styles.modifyLink} onClick={handleModifySmartExit}>
              {t('modify')} <Icon name="MdArrowForward" size={14} />
            </button>
          </div>

          <div className={styles.exitRows}>
            <div className={styles.exitRow}>
              <div className={styles.exitInfo}>
                <span className={styles.exitTitle}>{t('takeProfit')}</span>
                <span className={styles.exitDetails}>
                  @ +{position.takeProfit}% (${(position.entryPrice * (1 + position.takeProfit! / 100)).toFixed(8)})
                </span>
              </div>
              <label className={styles.toggleSwitch}>
                <input
                  type="checkbox"
                  checked={!!position.takeProfit}
                  onChange={(e) => handleToggleTakeProfit(e.target.checked)}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>

            <div className={styles.divider} />

            <div className={styles.exitRow}>
              <div className={styles.exitInfo}>
                <span className={styles.exitTitle}>{t('stopLoss')}</span>
                <span className={styles.exitDetails}>
                  @ -{position.stopLoss}% (${(position.entryPrice * (1 - position.stopLoss! / 100)).toFixed(8)})
                </span>
              </div>
              <label className={styles.toggleSwitch}>
                <input
                  type="checkbox"
                  checked={!!position.stopLoss}
                  onChange={(e) => handleToggleStopLoss(e.target.checked)}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>
          </div>

          <div className={styles.trailingStop}>
            <div className={styles.trailingInfo}>
              <Icon name="MdSwapVert" className={styles.mutedIcon} />
              <span>{t('trailingStop')}</span>
            </div>
            <span className={styles.trailingBadge}>{t('disabled')}</span>
          </div>
        </section>

        {/* Risk Radar */}
        <section className={`${styles.riskRadar} ${styles.metallicBg}`}>
          <div className={styles.radarHeader}>
            <h3 className={styles.radarTitle}>
              <Icon name="MdShield" className={styles.mutedIcon} />
              {t('riskRadar')}
            </h3>
            <span className={styles.safeBadge}>{t('safe')}</span>
          </div>

          <div className={styles.indicators}>
            <div className={styles.indicator}>
              <Icon name="MdLock" className={styles.successIcon} />
              <span>{t('liquidityLocked')}</span>
            </div>
            <div className={styles.indicator}>
              <Icon name="MdVerifiedUser" className={styles.successIcon} />
              <span>{t('mintRevoked')}</span>
            </div>
            <div className={styles.indicator}>
              <Icon name="MdGroups" className={styles.successIcon} />
              {/* Временно без интерполяции, чтобы избежать ошибки типа */}
              <span>Holders: 10k+</span>
            </div>
          </div>

          <div className={styles.riskScore}>
            <div className={styles.scoreLabel}>
              <span>{t('riskScore')}</span>
              <span className={styles.scoreValue}>2/10</span>
            </div>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: '20%' }} />
            </div>
          </div>
        </section>

        {/* Position Details */}
        <section className={`${styles.detailsCard} ${styles.metallicBg}`}>
          <h3 className={styles.detailsTitle}>
            <Icon name="MdInfo" className={styles.accentIcon} />
            {t('positionDetails')}
          </h3>

          <div className={styles.detailsGrid}>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>{t('leverage')}</span>
              <span className={styles.detailValue}>{position.leverage}x</span>
            </div>
            <div className={styles.divider} />

            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>{t('collateral')}</span>
              <span className={styles.detailValue}>{position.collateral} SOL</span>
            </div>
            <div className={styles.divider} />

            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>{t('liqPrice')}</span>
              <span className={styles.detailValue}>${position.liquidationPrice.toFixed(8)}</span>
            </div>
            <div className={styles.divider} />

            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>{t('fundingRate')}</span>
              <span className={`${styles.detailValue} ${styles.positive}`}>
                +{position.fundingRate}%
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Action Dock */}
      <div className={styles.actionDock}>
        <button
          className={`${styles.actionButton} btn-danger`}
          onClick={handleClosePosition}
        >
          <Icon name="MdClose" size={20} />
          <span>{t('closePosition')}</span>
        </button>
        <button
          className={`${styles.actionButton} btn-accent`}
          onClick={handleAddToPosition}
        >
          <Icon name="MdAdd" size={20} />
          <span>{t('addToPosition')}</span>
        </button>
      </div>

      <BottomNavigation />
    </div>
  );
};