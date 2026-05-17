import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { useAppDispatch } from './store/hooks';
import { useTelegram } from './providers/telegram-provider';
import { loginWithTelegram } from './store/thunks/authThunks';
import { fetchCurrentWallet } from './store/thunks/walletThunks';
import { router } from './router';
//
export const App = () => {
  const dispatch = useAppDispatch();
  const { webApp, isReady } = useTelegram();

  useEffect(() => {
    if (isReady && webApp?.initData) {
      const initData = webApp.initData.trim();
      if (!initData) return;
      dispatch(loginWithTelegram(initData))
        .unwrap()
        .then(() => dispatch(fetchCurrentWallet()))
        .catch((err) => console.error('[Auth] Failed:', err));
    }
  }, [dispatch, isReady, webApp]);

  return <RouterProvider router={router} />;
};