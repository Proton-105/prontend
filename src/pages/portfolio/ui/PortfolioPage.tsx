import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { fetchPortfolio } from '@/app/store/thunks/portfolioThunks';
import { SummaryCard } from './SummaryCard/SummaryCard';
import { LossShieldCard } from './LossShieldCard/LossShieldCard';
import { PositionCard } from './PositionCard/PositionCard';
import { Icon } from '@/shared/ui/icon/Icon';
import { BottomNavigation } from '@/shared/ui/bottom-navigation/BottomNavigation';
import styles from './PortfolioPage.module.scss';
import { useNavigate } from 'react-router-dom';
export const PortfolioPage = () => {
  const { t } = useTranslation('portfolio');
  const { webApp } = useTelegram();
  const dispatch = useAppDispatch();
  const { summary, positions, loading, error } = useAppSelector(state => state.portfolio);
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(fetchPortfolio());
  }, [dispatch]);

  const handleSettings = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate('/automate');
  };

  const handleHistory = () => {
    webApp?.HapticFeedback.impactOccurred('light');
     navigate('/wallet');
  };

  if (loading) {
    return <div className={styles.loading}>{t('common:loading')}</div>;
  }

  if (error) {
    return <div className={styles.error}>Error: {error}</div>;
  }

  return (
    <div className={styles.page}>
      {/* Background Effects */}
      <div className={styles.backgroundEffects}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />
      </div>

      <main className={styles.mainContent}>
        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>{t('title')}</h1>
          <button onClick={handleSettings} className={styles.settingsButton}>
            <Icon name="MdSettings" size="md" />
          </button>
        </header>

        {/* Content */}
        <div className={styles.content}>
          <SummaryCard summary={summary} />

          <LossShieldCard
            used={summary.lossShield.used}
            limit={summary.lossShield.limit}
            active={summary.lossShield.active}
          />

          <div className={styles.positionsHeader}>
            <h2>{t('positions')} <span className={styles.positionsCount}>({summary.positionsCount})</span></h2>
            <button onClick={handleHistory} className={styles.historyButton}>
              {t('history')}
            </button>
          </div>

          <div className={styles.positionsList}>
            {positions.map((position) => (
              <PositionCard key={position.id} position={position} />
            ))}
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};