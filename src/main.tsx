import React from 'react';
import ReactDOM from 'react-dom/client';
import { TelegramProvider } from '@/app/providers/telegram-provider';
import '@/app/styles/index.css';
import { I18nProvider } from './app/providers/i18n-provider';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { App } from './app/App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <TelegramProvider>
        <I18nProvider>
          <App />
        </I18nProvider>
      </TelegramProvider>
    </Provider>
  </React.StrictMode>
);