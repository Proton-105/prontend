import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import styles from './AmountInput.module.scss';

interface AmountInputProps {
  value: number;
  onChange: (value: number) => void;
  max: number;
}

export const AmountInput = ({ value, onChange, max }: AmountInputProps) => {
  const { t } = useTranslation('trade');
  const { webApp } = useTelegram();

  const handleQuickAmount = (amount: number) => {
    onChange(amount);
    webApp?.HapticFeedback.impactOccurred('light');
  };

  const handleMax = () => {
    onChange(max);
    webApp?.HapticFeedback.impactOccurred('medium');
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <label className={styles.label}>{t('amountSol')}</label>
        <div className={styles.available}>
          <span>{t('available')}: </span>
          <span className={styles.availableValue}>{max} SOL</span>
        </div>
      </div>

      <div className={styles.inputRow}>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className={styles.input}
          placeholder="0.0"
          min={0}
          max={max}
          step="any"
        />
        <span className={styles.unit}>SOL</span>
      </div>

      <div className={styles.quickButtons}>
        <button className={styles.quickButton} onClick={() => handleQuickAmount(0.1)}>0.1</button>
        <button className={styles.quickButton} onClick={() => handleQuickAmount(0.5)}>0.5</button>
        <button className={styles.quickButton} onClick={() => handleQuickAmount(1.0)}>1.0</button>
        <button className={styles.maxButton} onClick={handleMax}>MAX</button>
      </div>
    </div>
  );
};