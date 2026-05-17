import { createBrowserRouter } from 'react-router-dom';
import { WelcomePage } from '@/pages/welcome/ui/WelcomePage';
import { TelegramGuard } from '../lib/telegram/TelegramGuard';
import { WalletCreatePage } from '@/pages/wallet-create/ui/WalletCreatePage';
// import { ConfirmPhrasePage } from '@/pages/confirm-phrase/ui/ConfirmPhrasePage';
import { PortfolioPage } from '@/pages/portfolio/ui/PortfolioPage';
import { TradePage } from '@/pages/trade/ui/TradePage';
import { TradeStatusPage } from '@/pages/trade-status/ui/TradeStatusPage';
import { TradeSuccessPage } from '@/pages/trade-success/ui/TradeSuccessPage';
import NotFound from '@/pages/404/ui/NotFound';
import { PositionDetailsPage } from '@/pages/position-details/ui/PositionDetailsPage';
import { WalletPage } from '@/pages/wallet/ui/WalletPage';
import { LossShieldPage } from '@/pages/automate/ui/LossShieldPage';
import { ImportWalletPage } from '@/pages/import-wallet/ui/ImportWalletPage';
// ... другие страницы

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
  <TelegramGuard>
        <WelcomePage />
      </TelegramGuard>
    ),
  },
  {
    path: '/wallet-create',
     element: (
       <TelegramGuard>
        <WalletCreatePage />
     </TelegramGuard>
    ),

  },
  {
    path: '/import-wallet',
     element: (
       <TelegramGuard>
        <ImportWalletPage />
     </TelegramGuard>
    ),

  },
  {
    path: '/portfolio',
  element: (
 <TelegramGuard>
      <PortfolioPage />
 </TelegramGuard>
  ),
  },
  {
  path: '/trade',
  element: (
    <TelegramGuard>
      <TradePage />
</TelegramGuard>
  ),
},
{
  path: '/trade-status',
  element: (
   <TelegramGuard>
      <TradeStatusPage />
 </TelegramGuard>
  ),
},
{
  path: '/trade-success',
  element: (
   <TelegramGuard>
      <TradeSuccessPage />
    </TelegramGuard>
  ),
},
{
  path: '/position/:id',
  element: (
    <TelegramGuard>
      <PositionDetailsPage/>
   </TelegramGuard>
  ),
},
{
  path: '/wallet',  
  element: (
    <TelegramGuard>
      <WalletPage/>
   </TelegramGuard>
  ),
},
{
  path: '/automate',  
  element: (
  <TelegramGuard>
      <LossShieldPage/>
</TelegramGuard>
  ),
},

 {
    path: '*',
    element: (
      <TelegramGuard>
        <NotFound />
      </TelegramGuard>
    ),
  },
  // ... остальные маршруты
]);