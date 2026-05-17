import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Icon, IconName } from '@/shared/ui/icon/Icon';
import styles from './BottomNavigation.module.scss';

const navItems: { key: string; icon: IconName; path: string }[] = [
  { key: 'trade', icon: 'MdCandlestickChart', path: '/trade' },
  { key: 'portfolio', icon: 'MdPieChart', path: '/portfolio' },
  { key: 'wallet', icon: 'MdAccountBalanceWallet', path: '/wallet' },
  { key: 'auto', icon: 'MdSmartToy',path: '/automate' },
];

export const BottomNavigation = () => {
  const { t } = useTranslation('bottom-navigation'); // ✅ дефис, как в имени папки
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
            <span className={styles.label}>{t(item.key)}</span>
            {isActive && <div className={styles.activeDot} />}
          </button>
        );
      })}
    </nav>
  );
};