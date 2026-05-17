import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { Icon } from '@/shared/ui/icon/Icon';
import styles from './TokenAddressInput.module.scss';

interface TokenAddressInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  tokenSymbol?: string;
}

export const TokenAddressInput = ({ value, onChange, error, tokenSymbol }: TokenAddressInputProps) => {
  const { t } = useTranslation('trade');
  const { webApp } = useTelegram();

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      webApp?.HapticFeedback.notificationOccurred('success');
    } catch (err) {
      webApp?.HapticFeedback.notificationOccurred('error');
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <label className={styles.label}>{t('tokenAddress')}</label>
        <div className={styles.rugIndicator}>
          <div className={styles.ping} />
          <span className={styles.rugText}>{t('rugRadar')}</span>
        </div>
      </div>
      <div className={styles.inputRow}>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t('pasteAddress')}
          className={`${styles.input} ${error ? styles.inputError : ''}`}
        />
        <button onClick={handlePaste} className={styles.pasteButton}>
          <Icon name="MdContentPaste" size="md" />
        </button>
      </div>
      {error && <div className={styles.error}>{error}</div>}
      {tokenSymbol && !error && <div className={styles.tokenSymbol}>{tokenSymbol}</div>}
    </div>
  );
};