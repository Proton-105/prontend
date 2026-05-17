export interface LossShieldSettings {
  enabled: boolean;
  dailyLimit: number;        // SOL
  perTradeLimit: number;     // SOL
  maxPositionLossPercent: number;
  maxDrawdownPercent: number;
  triggerActions: {
    pauseTrading: boolean;
    closeLosingPositions: boolean;
    sendNotifications: boolean;
    reduceLeverage: boolean;
  };
  stats: {
    protectedTrades: number;
    lossesPreventedSol: number;
    triggeredThisMonth: number;
    activeDays: number;
  };
  usedToday: number;         // SOL, для прогресс-бара
}