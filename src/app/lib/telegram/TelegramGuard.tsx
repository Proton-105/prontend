import { ReactNode } from 'react';
import { useTelegram } from '@/app/providers/telegram-provider';
import { useTranslation } from 'react-i18next';

import styles from './TelegramGuard.module.scss';
import FallBack from '@/pages/FallBack/ui/FallBack';

interface TelegramGuardProps {
  children: ReactNode;
  fallback?: ReactNode; // возможность передать свой fallback
}

export const TelegramGuard = ({ children, fallback }: TelegramGuardProps) => {
  const { t } = useTranslation('common');
  const { isReady, webApp } = useTelegram();

  if (!isReady) {
    return <div className={styles.loading}>{t('loading')}</div>;
  }

  // Проверяем, что webApp существует и содержит реальные данные от Telegram
  const isValidTelegramContext = webApp && webApp.initData && webApp.initData.length > 0;

  if (!isValidTelegramContext) {
    // Если передан кастомный fallback – используем его, иначе показываем FallBack
    if (fallback) return <>{fallback}</>;
    return <FallBack />;
  }

  return <>{children}</>;
};