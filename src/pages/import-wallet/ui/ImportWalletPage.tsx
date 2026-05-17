import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useImportWallet } from '../model/useImportWallet';
import { Icon } from '@/shared/ui/icon/Icon';
import { Button } from '@/shared/ui/button/Button';
import { Input } from '@/shared/ui/input/Input';
import styles from './ImportWalletPage.module.scss';

export const ImportWalletPage = () => {
  const { t } = useTranslation('import-wallet');
  const { webApp, colorScheme } = useTelegram();
  const {
    privateKey,
    setPrivateKey,
    loading,
    error,
    handleImport,
    handleBack,
  } = useImportWallet();

  return (
    <div className={styles.importWalletPage}>
      {/* Background Effects */}
      <div className={styles.backgroundEffects}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />
        <div className={styles.glow3} />
        <div className={styles.gridPattern} />
      </div>

      <main className={styles.mainContent}>
        <header className={styles.header}>
          <button onClick={handleBack} className={styles.backButton}>
            <Icon name="MdArrowBack" size="md" />
          </button>
          <h1 className={styles.title}>{t('title')}</h1>
          <div className={styles.placeholder} />
        </header>

        <div className={styles.content}>
          <p className={styles.description}>{t('description')}</p>

          <div className={styles.inputWrapper}>
            <Input
              type="text"
              value={privateKey}
              onChange={(e) => setPrivateKey(e.target.value)}
              placeholder={t('privateKeyPlaceholder')}
              className={styles.input}
              disabled={loading}
              //@ts-ignore
              error={error ? true : false}
            />
            {error && <div className={styles.error}>{error}</div>}
          </div>

          <div className={styles.infoCard}>
            <Icon name="MdInfo" size="md" className={styles.infoIcon} />
            <p>{t('info')}</p>
          </div>
        </div>

        <footer className={styles.footer}>
          <Button
            variant="primary"
            fullWidth
            onClick={handleImport}
            disabled={loading || !privateKey.trim()}
            className={styles.importButton}
          >
            {loading ? t('importing') : t('import')}
          </Button>
        </footer>
      </main>
    </div>
  );
};