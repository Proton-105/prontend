import React, { createContext, useContext, useEffect, useState } from 'react';
import { isTelegramWebApp, getTelegramWebApp, TelegramWebApp } from '@/app/lib/telegram/webapp';

// Типы для пользователя и чата (можно вынести в отдельный файл, если нужно)
interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

interface TelegramChat {
  id: number;
  type: 'group' | 'supergroup' | 'channel';
  title?: string;
  username?: string;
}

interface TelegramContextValue {
  webApp: TelegramWebApp | null;
  isReady: boolean;
  platform: string;
  colorScheme: 'light' | 'dark';
   initData?: string;
  user?: TelegramUser;
  chat?: TelegramChat;
}

const TelegramContext = createContext<TelegramContextValue | null>(null);

export const  useTelegram = () => {
  const context = useContext(TelegramContext);
  if (!context) throw new Error('useTelegram must be used within TelegramProvider');
  return context;
};

export const TelegramProvider = ({ children }: { children: React.ReactNode }) => {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<TelegramUser | undefined>();
  const [chat, setChat] = useState<TelegramChat | undefined>();
  const [initData, setInitData] = useState<string | undefined>();
  useEffect(() => {
    if (isTelegramWebApp()) {
      const tg = getTelegramWebApp();
      if (tg) {
        // Инициализация
        tg.ready();
        tg.expand();
        setInitData(tg.initData);
        // Отключаем свайпы на iOS (экспериментально)
        if (tg.platform === 'ios' && tg.disableVerticalSwipes) {
          tg.disableVerticalSwipes();
        }

        // Извлекаем данные пользователя и чата
        const { user: tgUser, chat: tgChat } = tg.initDataUnsafe;
        if (tgUser) {
          setUser(tgUser as TelegramUser);
        }
        if (tgChat) {
          setChat(tgChat as TelegramChat);
        }

        setWebApp(tg);
        setIsReady(true);

        // Слушаем изменение темы
        const handleThemeChange = () => {
          window.dispatchEvent(new Event('tg-theme-changed'));
        };
        tg.onEvent('themeChanged', handleThemeChange);

        return () => {
          tg.offEvent('themeChanged', handleThemeChange);
        };
      }
    } else {
      // Не в Telegram — всё равно считаем себя готовыми
      setIsReady(true);
    }
  }, []);

  const value: TelegramContextValue = {
    webApp,
    isReady,
    platform: webApp?.platform ?? 'unknown',
    colorScheme: webApp?.colorScheme ?? 'dark',
    user,
    chat,
    initData,
  };

  return <TelegramContext.Provider value={value}>{children}</TelegramContext.Provider>;
};