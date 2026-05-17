import React from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/shared/ui/icon/Icon';
import { BottomNavigation } from '@/shared/ui/bottom-navigation/BottomNavigation';
import { useLossShieldPage } from '../model/useLossShieldPage';
import styles from './LossShieldPage.module.scss';

export const LossShieldPage: React.FC = () => {
  const { t } = useTranslation('automate');
  const { lossShield, progressPercent, handleToggleShield, handleToggleAction } = useLossShieldPage();

  return (
    <div className={styles.page}>
      {/* Background Effects */}
      <div className={styles.backgroundEffects}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
      </div>

      {/* Header */}
      <header className={styles.header}>
        <h1>{t('title')}</h1>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Shield Status Card */}
        <div className={styles.shieldCard}>
          <div className={styles.shieldHeader}>
            <div className={styles.shieldInfo}>
              <div className={styles.shieldIcon}>
                <Icon name="MdShield" className={styles.icon} />
              </div>
              <div className={styles.shieldText}>
                <span className={styles.shieldLabel}>{t('shieldStatus')}</span>
                <span className={styles.shieldStatus}>
                  {lossShield.enabled ? t('active') : t('inactive')}
                </span>
              </div>
            </div>
            <label className={styles.toggle}>
              <input
                type="checkbox"
                checked={lossShield.enabled}
                onChange={handleToggleShield}
              />
              <span className={styles.slider} />
            </label>
          </div>

          <div className={styles.progressSection}>
            <div className={styles.progressHeader}>
              <span className={styles.label}>{t('dailyLossLimit')}</span>
              <div className={styles.value}>
                <span className={styles.used}>{lossShield.usedToday.toFixed(1)}</span>
                <span className={styles.limit}> / {lossShield.dailyLimit} SOL used</span>
              </div>
            </div>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className={styles.infoMessage}>
              <Icon name="MdInfo" className={styles.infoIcon} />
              <span>{t('infoMessage')}</span>
            </div>
          </div>
        </div>

        {/* Limits Card */}
        <div className={styles.limitsCard}>
          <h3>{t('lossLimits')}</h3>
          <div className={styles.limitRow}>
            <div className={styles.limitLabel}>
              <Icon name="MdCalendarToday" className={styles.limitIcon} />
              <span>{t('dailyLimit')}</span>
            </div>
            <span className={styles.limitValue}>{lossShield.dailyLimit} SOL</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.limitRow}>
            <div className={styles.limitLabel}>
              <Icon name="MdSwapHoriz" className={styles.limitIcon} />
              <span>{t('perTradeLimit')}</span>
            </div>
            <span className={styles.limitValue}>{lossShield.perTradeLimit} SOL</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.limitRow}>
            <div className={styles.limitLabel}>
              <Icon name="MdShowChart" className={styles.limitIcon} />
              <span>{t('maxPositionLoss')}</span>
            </div>
            <span className={`${styles.limitValue} ${styles.error}`}>
              -{lossShield.maxPositionLossPercent}%
            </span>
          </div>
          <div className={styles.divider} />
          <div className={styles.limitRow}>
            <div className={styles.limitLabel}>
              <Icon name="MdTrendingDown" className={styles.limitIcon} />
              <span>{t('maxDrawdown')}</span>
            </div>
            <span className={`${styles.limitValue} ${styles.warning}`}>
              -{lossShield.maxDrawdownPercent}%
            </span>
          </div>
        </div>

        {/* Trigger Actions Card */}
        <div className={styles.triggerCard}>
          <h3>{t('onTriggerActions')}</h3>
          <div className={styles.actionList}>
            <div className={styles.actionItem}>
              <div className={styles.actionInfo}>
                <div className={styles.actionIcon}>
                  <Icon name="MdPauseCircle" className={styles.icon} />
                </div>
                <div className={styles.actionText}>
                  <span className={styles.actionTitle}>{t('pauseTrading')}</span>
                  <span className={styles.actionDesc}>{t('pauseTradingDesc')}</span>
                </div>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={lossShield.triggerActions.pauseTrading}
                  onChange={() => handleToggleAction('pauseTrading')}
                />
                <span className={styles.slider} />
              </label>
            </div>
            <div className={styles.divider} />
            <div className={styles.actionItem}>
              <div className={styles.actionInfo}>
                <div className={styles.actionIcon}>
                  <Icon name="MdCloseFullscreen" className={styles.icon} />
                </div>
                <div className={styles.actionText}>
                  <span className={styles.actionTitle}>{t('closeLosingPositions')}</span>
                  <span className={styles.actionDesc}>{t('closeLosingPositionsDesc')}</span>
                </div>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={lossShield.triggerActions.closeLosingPositions}
                  onChange={() => handleToggleAction('closeLosingPositions')}
                />
                <span className={styles.slider} />
              </label>
            </div>
            <div className={styles.divider} />
            <div className={styles.actionItem}>
              <div className={styles.actionInfo}>
                <div className={styles.actionIcon}>
                  <Icon name="MdNotificationsActive" className={styles.icon} />
                </div>
                <div className={styles.actionText}>
                  <span className={styles.actionTitle}>{t('sendNotifications')}</span>
                  <span className={styles.actionDesc}>{t('sendNotificationsDesc')}</span>
                </div>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={lossShield.triggerActions.sendNotifications}
                  onChange={() => handleToggleAction('sendNotifications')}
                />
                <span className={styles.slider} />
              </label>
            </div>
            <div className={styles.divider} />
            <div className={styles.actionItem}>
              <div className={styles.actionInfo}>
                <div className={styles.actionIcon}>
                  <Icon name="MdLowPriority" className={styles.icon} />
                </div>
                <div className={styles.actionText}>
                  <span className={styles.actionTitle}>{t('reduceLeverage')}</span>
                  <span className={styles.actionDesc}>{t('reduceLeverageDesc')}</span>
                </div>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={lossShield.triggerActions.reduceLeverage}
                  onChange={() => handleToggleAction('reduceLeverage')}
                />
                <span className={styles.slider} />
              </label>
            </div>
          </div>
        </div>

        {/* Protection Stats Card */}
        <div className={styles.statsCard}>
          <h3>{t('protectionStats')}</h3>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>{t('protectedTrades')}</div>
              <div className={styles.statValue}>{lossShield.stats.protectedTrades}</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>{t('lossesPrevented')}</div>
              <div className={`${styles.statValue} ${styles.success}`}>
                {lossShield.stats.lossesPreventedSol} SOL
              </div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>{t('triggeredThisMonth')}</div>
              <div className={`${styles.statValue} ${styles.warning}`}>
                {lossShield.stats.triggeredThisMonth}
              </div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>{t('activeDays')}</div>
              <div className={styles.statValue}>{lossShield.stats.activeDays}</div>
            </div>
          </div>
        </div>

        {/* Advanced Settings Button */}
        <button className={styles.advancedButton}>
          <Icon name="MdSettings" className={styles.icon} />
          {t('advancedSettings')}
        </button>

        {/* Disclaimer */}
        <p className={styles.disclaimer}>{t('disclaimer')}</p>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};