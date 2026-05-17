import { combineReducers } from '@reduxjs/toolkit';
import walletReducer from './slices/walletSlice';
import portfolioReducer from './slices/portfolioSlice';
import transactionsReducer from './slices/transactionsSlice';
import settingsReducer from './slices/settingsSlice';
import authReducer from './slices/authSlice';
const rootReducer = combineReducers({
  wallet: walletReducer,
  portfolio: portfolioReducer,
  transactions: transactionsReducer,
  settings: settingsReducer,
   auth: authReducer,
});

export default rootReducer;