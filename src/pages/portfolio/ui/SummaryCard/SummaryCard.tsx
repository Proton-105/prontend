import { useTranslation } from 'react-i18next';
import { Card } from '@/shared/ui/card/Card';
import { Icon } from '@/shared/ui/icon/Icon';
import { PortfolioSummary } from '@/entities/portfolio/model/types';
import styles from './SummaryCard.module.scss';

interface SummaryCardProps {
  summary: PortfolioSummary;
}

export const SummaryCard = ({ summary }: SummaryCardProps) => {
  const { t } = useTranslation('portfolio');
  const isPositive = summary.pnlPercent >= 0;

  return (
    <Card className={styles.summaryCard}>
      <div className={styles.backgroundGlow} />
      <div className={styles.content}>
        <div className={styles.label}>{t('totalBalance')}</div>
        <div className={styles.balanceRow}>
          <span className={styles.balanceSol}>${summary.totalBalanceUsd.toFixed(2)}</span>
          <span className={styles.balanceSolUnit}>USD</span>
        </div>
        <div className={`${styles.pnl} ${isPositive ? styles.positive : styles.negative}`}>
          <Icon name={isPositive ? 'MdTrendingUp' : 'MdTrendingDown'} size="sm" />
          <span className={styles.pnlText}>
            {isPositive ? '+' : ''}${Math.abs(summary.pnlSol).toFixed(2)} ({isPositive ? '+' : ''}{summary.pnlPercent}%)
          </span>
        </div>
      </div>
    </Card>
  );
};