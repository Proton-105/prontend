import { useTranslation } from 'react-i18next';
import { Card } from '@/shared/ui/card/Card';
import { ProgressBar } from '@/shared/ui/progress-bar/ProgressBar';
import { Icon } from '@/shared/ui/icon/Icon';
import styles from './LossShieldCard.module.scss';

interface LossShieldCardProps {
  used: number;
  limit: number;
  active: boolean;
}

export const LossShieldCard = ({ used, limit, active }: LossShieldCardProps) => {
  const { t } = useTranslation('portfolio');

  return (
    <Card className={styles.lossShieldCard}>
      <div className={styles.header}>
        <div className={styles.title}>
          <Icon name="MdShield" size="sm" className={styles.shieldIcon} />
          <span>{t('lossShield')}</span>
          {active && <span className={styles.activeBadge}>{t('active')}</span>}
        </div>
        <button className={styles.configureButton}>
          {t('configure')}
          <Icon name="MdArrowForward" size="xs" />
        </button>
      </div>

      <ProgressBar value={used} max={limit} color={active ? '#71797E' : undefined} />

      <div className={styles.limitInfo}>
        <span>{t('dailyLimitUsed')}</span>
        <span className={styles.limitValue}>{used} / {limit} SOL</span>
      </div>
    </Card>
  );
};