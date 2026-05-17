import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LossShieldSettings } from '@/entities/settings/model/types';

interface SettingsState {
  slippage: number;
  theme: 'light' | 'dark' | 'system';
  language: string;
  lossShield: LossShieldSettings;
}

const initialState: SettingsState = {
  slippage: 1.0,
  theme: 'system',
  language: 'en',
  lossShield: {
    enabled: true,
    dailyLimit: 5.0,
    perTradeLimit: 1.0,
    maxPositionLossPercent: 50,
    maxDrawdownPercent: 25,
    triggerActions: {
      pauseTrading: true,
      closeLosingPositions: true,
      sendNotifications: true,
      reduceLeverage: false,
    },
    stats: {
      protectedTrades: 142,
      lossesPreventedSol: 4.2,
      triggeredThisMonth: 3,
      activeDays: 24,
    },
    usedToday: 2.3,
  },
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSlippage: (state, action: PayloadAction<number>) => {
      state.slippage = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'system'>) => {
      state.theme = action.payload;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
    toggleLossShield: (state) => {
      state.lossShield.enabled = !state.lossShield.enabled;
    },
    setLossShieldDailyLimit: (state, action: PayloadAction<number>) => {
      state.lossShield.dailyLimit = action.payload;
    },
    setLossShieldPerTradeLimit: (state, action: PayloadAction<number>) => {
      state.lossShield.perTradeLimit = action.payload;
    },
    setLossShieldMaxPositionLoss: (state, action: PayloadAction<number>) => {
      state.lossShield.maxPositionLossPercent = action.payload;
    },
    setLossShieldMaxDrawdown: (state, action: PayloadAction<number>) => {
      state.lossShield.maxDrawdownPercent = action.payload;
    },
    toggleTriggerAction: (state, action: PayloadAction<keyof LossShieldSettings['triggerActions']>) => {
      const actionName = action.payload;
      state.lossShield.triggerActions[actionName] = !state.lossShield.triggerActions[actionName];
    },
    setUsedToday: (state, action: PayloadAction<number>) => {
      state.lossShield.usedToday = action.payload;
    },
  },
});

export const {
  setSlippage,
  setTheme,
  setLanguage,
  toggleLossShield,
  setLossShieldDailyLimit,
  setLossShieldPerTradeLimit,
  setLossShieldMaxPositionLoss,
  setLossShieldMaxDrawdown,
  toggleTriggerAction,
  setUsedToday,
} = settingsSlice.actions;
export default settingsSlice.reducer;