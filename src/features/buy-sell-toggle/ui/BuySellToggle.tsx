import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { MdTrendingUp, MdTrendingDown } from 'react-icons/md';
import styles from './BuySellToggle.module.scss';

interface BuySellToggleProps {
  value: 'buy' | 'sell';
  onChange: (value: 'buy' | 'sell') => void;
}

export const BuySellToggle = ({ value, onChange }: BuySellToggleProps) => {
  const { t } = useTranslation('trade');
  const { webApp } = useTelegram();

  const handleToggle = (newValue: 'buy' | 'sell') => {
    if (newValue !== value) {
      webApp?.HapticFeedback.impactOccurred('light');
      onChange(newValue);
    }
  };

  return (
    <div className={styles.container}>
      <button
        className={`${styles.button} ${value === 'buy' ? styles.active : ''}`}
        onClick={() => handleToggle('buy')}
      >
        <MdTrendingUp />
        <span>{t('buy')}</span>
      </button>
      <button
        className={`${styles.button} ${value === 'sell' ? styles.active : ''}`}
        onClick={() => handleToggle('sell')}
      >
        <MdTrendingDown />
        <span>{t('sell')}</span>
      </button>
    </div>
  );
};