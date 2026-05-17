// pages/welcome/ui/WelcomePage.tsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { WelcomeWalletActions } from '@/features/wallet-connection/ui/WelcomeWalletActions/WelcomeWalletActions';
import { Icon } from '@/shared/ui/icon/Icon';
import { useAppSelector } from '@/app/store/hooks';
import styles from './WelcomePage.module.scss';

export const WelcomePage = () => {
  const { t } = useTranslation('welcome');
  const { webApp, colorScheme } = useTelegram();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const hasWallet = useAppSelector((state) => state.wallet.hasWallet);
  const wallets = useAppSelector((state) => state.wallet.wallets);

  // Автоматический переход, если есть кошелек
  useEffect(() => {
    if (isAuthenticated && hasWallet) {
      navigate('/wallet');
    }
  }, [isAuthenticated, hasWallet, navigate]);

  const handleGoToPortfolio = () => {
    navigate('/wallet');
  };

  return (
    <div className={styles.welcomePage}>
      {/* Background Effects */}
      <div className={styles.backgroundEffects}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />
        <div className={styles.glow3} />
        <div className={styles.gridPattern} />
      </div>

      <main className={styles.mainContent}>
        {/* Logo & Brand */}
        <div className={styles.brandSection}>
          <div className={styles.logoWrapper}>
            <div className={styles.logo}>
              <Icon name="MdAccountBalanceWallet" size="xl" className={styles.logoIcon} />
            </div>
            <div className={styles.verifiedBadge}>
              <Icon name="MdVerified" size="sm" className={styles.verifiedIcon} />
            </div>
          </div>
          <h1 className={styles.title}>{t('title')}</h1>
          <div className={styles.subtitleWrapper}>
            <div className={styles.pulseDot} />
            <p className={styles.subtitle}>{t('subtitle')}</p>
          </div>
        </div>

        {/* Features Card */}
        <div className={styles.featuresCard}>
          <div className={styles.cardGlow} />
          <ul className={styles.featuresList}>
            <li className={styles.featureItem}>
              <div className={`${styles.featureIconWrapper} ${styles.bolt}`}>
                <Icon name="MdBolt" size="lg" className={styles.featureIcon} />
              </div>
              <div className={styles.featureText}>
                <span className={styles.featureTitle}>
                  {t('features.execution.title')}
                </span>
                <p className={styles.featureDescription}>
                  {t('features.execution.description')}
                </p>
              </div>
            </li>
            <li className={styles.featureItem}>
              <div className={`${styles.featureIconWrapper} ${styles.shield}`}>
                <Icon name="MdShield" size="lg" className={styles.featureIcon} />
              </div>
              <div className={styles.featureText}>
                <span className={styles.featureTitle}>
                  {t('features.protection.title')}
                </span>
                <p className={styles.featureDescription}>
                  {t('features.protection.description')}
                </p>
              </div>
            </li>
            <li className={styles.featureItem}>
              <div className={`${styles.featureIconWrapper} ${styles.smartToy}`}>
                <Icon name="MdSmartToy" size="lg" className={styles.featureIcon} />
              </div>
              <div className={styles.featureText}>
                <span className={styles.featureTitle}>
                  {t('features.automation.title')}
                </span>
                <p className={styles.featureDescription}>
                  {t('features.automation.description')}
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Wallet Actions */}
        <WelcomeWalletActions
          onGoToPortfolio={handleGoToPortfolio}
          showPortfolioButton={isAuthenticated && hasWallet}
        />
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.securityNote}>
          <Icon name="MdLock" size="xs" className={styles.lockIcon} />
          <span>{t('security.nonCustodial')}</span>
        </div>
        <div className={styles.divider} />
        <p className={styles.securityMessage}>
          <span>{t('security.message').split(':')[0]}:</span>
          {t('security.message').split(':')[1]}
        </p>
        <div className={styles.footerBadges}>
          <div className={styles.badge}>
            <div className={styles.badgeDot} />
            <span>{t('security.solana')}</span>
          </div>
          <div className={styles.badgeDivider} />
          <div className={styles.badge}>
            <Icon name="MdVerified" size="xs" className={styles.badgeIcon} />
            <span>{t('security.audited')}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};