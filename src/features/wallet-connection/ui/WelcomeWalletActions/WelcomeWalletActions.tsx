import { useTelegram } from '@/app/providers/telegram-provider';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/ui/button/Button';
import { Icon } from '@/shared/ui/icon/Icon';
import styles from './WelcomeWalletActions.module.scss';

interface WelcomeWalletActionsProps {
  onGoToPortfolio?: () => void;
  showPortfolioButton?: boolean;
}

export const WelcomeWalletActions = ({
  onGoToPortfolio,
  showPortfolioButton,
}: WelcomeWalletActionsProps) => {
  const { t } = useTranslation('welcome');
  const navigate = useNavigate();
  const { webApp } = useTelegram();

  const handleCreateWallet = () => {
    webApp?.HapticFeedback.impactOccurred('medium');
    navigate('/wallet-create');
  };

  const handleImportWallet = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate('/import-wallet');
  };

  const handlePortfolio = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    if (onGoToPortfolio) onGoToPortfolio();
  };

  if (showPortfolioButton) {
    return (
      <div className={styles.actions}>
        <Button variant="primary" onClick={handlePortfolio} fullWidth>
          <Icon name="MdAccountBalanceWallet" size="sm" className={styles.buttonIcon} />
          <span>{t('goToPortfolio')}</span>
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.actions}>
      <Button variant="primary" onClick={handleCreateWallet}>
        <Icon name="MdAddCircle" size="sm" className={styles.buttonIcon} />
        <span>{t('createWallet')}</span>
      </Button>
      <Button variant="secondary" onClick={handleImportWallet}>
        <Icon name="MdFolderOpen" size="sm" className={styles.buttonIcon} />
        <span>{t('importWallet')}</span>
      </Button>
    </div>
  );
};