import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import {
  toggleLossShield,
  toggleTriggerAction,
  setUsedToday,
} from '@/app/store/slices/settingsSlice';
import { LossShieldSettings } from '@/entities/settings/model/types';

export const useLossShieldPage = () => {
  const dispatch = useAppDispatch();
  const lossShield = useAppSelector(state => state.settings.lossShield);

  const handleToggleShield = useCallback(() => {
    dispatch(toggleLossShield());
  }, [dispatch]);

  const handleToggleAction = useCallback((action: keyof LossShieldSettings['triggerActions']) => {
    dispatch(toggleTriggerAction(action));
  }, [dispatch]);

  // Для демонстрации можно обновлять usedToday (например, при изменении)
  // Здесь оставляем как есть, моковые данные уже в store.

  const progressPercent = (lossShield.usedToday / lossShield.dailyLimit) * 100;

  return {
    lossShield,
    progressPercent,
    handleToggleShield,
    handleToggleAction,
  };
};