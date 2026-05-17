import { useTranslation as useTranslationOriginal } from 'react-i18next';


// Обёртка с автоматическим определением неймспейса и типизацией
export function useTranslation() {
  return useTranslationOriginal();
}

// Для случаев, когда нужен конкретный неймспейс
// export function useScopedTranslation(ns: Namespace) {
//   return useTranslationOriginal(ns);
// }

// Хук для RTL-направления
export function useDirection() {
  const { i18n } = useTranslationOriginal();
  const isRTL = i18n.language === 'ar';
  return { dir: isRTL ? 'rtl' : 'ltr', isRTL };
}