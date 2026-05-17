import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useWalletCreate } from '../model/use-wallet-create';
import { Icon } from '@/shared/ui/icon/Icon';
import { Button } from '@/shared/ui/button/Button';
import { CopyButton } from '@/shared/ui/copy-button/CopyButton';
import styles from './WalletCreatePage.module.scss';

export const WalletCreatePage = () => {
  const { t } = useTranslation('wallet-create');
  const navigate = useNavigate();
  const { webApp } = useTelegram();
  const { wallet, loading, error, createWallet } = useWalletCreate();

  useEffect(() => {
    // При монтировании создаём кошелек
    createWallet();
  }, [createWallet]);

  const handleBack = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate(-1);
  };

  const handleContinue = () => {
    if (!wallet) return;
    webApp?.HapticFeedback.impactOccurred('medium');
    navigate('/portfolio');
  };

  if (loading) {
    return <div className={styles.loading}>{t('loading', { ns: 'common' })}</div>;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  if (!wallet) {
    return null;
  }

  return (
    <main className={styles.mainContent}>
      <header className={styles.header}>
        <button onClick={handleBack} className={styles.backButton}>
          <Icon name="MdArrowBack" size="md" />
        </button>
        <h1 className={styles.title}>{t('title')}</h1>
        <div className={styles.placeholder} />
      </header>

      <div className={styles.content}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <Icon name="MdCheck" size="sm" />
          </div>
          <span className={styles.successText}>{t('walletCreated')}</span>

          <div className={styles.addressRow}>
            <div className={styles.addressIcon}>
              <Icon name="MdAccountBalanceWallet" size="xs" />
            </div>
            <span className={styles.address}>{wallet.address}</span>
            <CopyButton
              textToCopy={wallet.address}
              className={styles.copyAddressButton}
            />
          </div>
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
          onClick={handleContinue}
          className={styles.continueButton}
        >
          <span>{t('continue')}</span>
          <Icon name="MdArrowForward" size="sm" />
        </Button>
      </footer>
    </main>
  );
};