// // Импорт типов JSON-словарей (для автокомплита)
// // import type commonRu from './dictionaries/common/ru.json';
// import type commonEn from './dictionaries/common/en.json';
// // import type errorsRu from './dictionaries/errors/ru.json';
// // import type tradeRu from './dictionaries/trade/ru.json';
// // ... импортируйте остальные языки и неймспейсы по необходимости

// // Типы доступных языков
// export type SupportedLanguage = 'en' | 'ru' | 'tr' | 'ar' | 'de';

// // Типы неймспейсов (ключи должны совпадать с именами папок/файлов)
// export type DefaultNamespace = 'common';
// export type Namespace =
//   | DefaultNamespace
//   | 'errors'
//   | 'trade'
//   | 'welcome'
//   | 'wallet-create'
//   | 'confirm-phrase'
//   | 'wallet-connection'
//   | 'notifications'
//   | 'trade-confirmation';

// // Структура ресурсов (для типизации i18next)
// export interface AppResources {
//   common: typeof commonEn;
//   errors: typeof commonEn;
// //   trade: typeof tradeRu;
//   welcome: typeof import('@/pages/welcome/i18n/ru.json');

// }

// // Расширение типов i18next
// declare module 'i18next' {
//   interface CustomTypeOptions {
//     defaultNS: DefaultNamespace;
//     resources: AppResources;
//   }
// }