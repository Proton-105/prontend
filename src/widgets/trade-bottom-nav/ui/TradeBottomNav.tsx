import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Icon, IconName } from '@/shared/ui/icon/Icon';
import styles from './TradeBottomNav.module.scss';

interface NavItem {
  key: string;
  icon: IconName;
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { key: 'portfolio', icon: 'MdPieChart', label: 'Portfolio', path: '/portfolio' },
  { key: 'trade', icon: 'MdSwapVert', label: 'Trade', path: '/trade' },
  { key: 'auto', icon: 'MdSmartToy', label: 'Automate', path: '/automate' },
  { key: 'wallet', icon: 'MdAccountBalanceWallet', label: 'Wallet', path: '/wallet' },
];

export const TradeBottomNav = () => {
  const { t } = useTranslation('common');
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className={styles.nav}>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.key}
            className={`${styles.item} ${isActive ? styles.active : ''}`}
            onClick={() => navigate(item.path)}
          >
            <Icon name={item.icon} size="lg" />
            <span className={styles.label}>{t(`nav.${item.key}`)}</span>
            {isActive && <div className={styles.activeDot} />}
          </button>
        );
      })}
    </nav>
  );
};