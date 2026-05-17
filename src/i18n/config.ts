import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Автоматически находим все JSON-файлы локализации в проекте
const translationModules = import.meta.glob('@/**/i18n/**/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Record<string, unknown>>;

const resources: Record<string, Record<string, any>> = {};

const SUPPORTED_LANGS = ['en', 'ru', 'tr', 'ar', 'de'];

Object.entries(translationModules).forEach(([path, jsonData]) => {
  // Извлекаем часть после /i18n/ до .json
  const match = path.match(/\/i18n\/(.+)\.json$/);
  if (!match) return;

  const fileName = match[1]; // например: 'en', 'common/en', 'dictionaries/common/en', 'welcome/en' и т.д.
  let lng: string;
  let namespace: string;

  // Если в fileName есть слеш, значит структура вложенная
  if (fileName.includes('/')) {
    const parts = fileName.split('/');
    lng = parts.pop()!;               // последняя часть — язык (en, ru, ...)
    const rawNamespace = parts.join('/'); // всё, что до языка (common, dictionaries/common, welcome, ...)

    // Если путь начинается с 'dictionaries/', убираем этот префикс,
    // чтобы dictionaries/common превратилось в common
    if (rawNamespace.startsWith('dictionaries/')) {
      namespace = rawNamespace.replace('dictionaries/', '');
    } else {
      namespace = rawNamespace;
    }
  } else {
    // Файл без слеша — например, 'en.json'. Пытаемся определить namespace по родительской папке.
    lng = fileName; // язык = имя файла

    // Пытаемся извлечь имя папки (pages/xxx, features/xxx, shared/ui/xxx)
    const namespaceMatch = path.match(/\/pages\/(.+?)\/i18n\//) ||
                           path.match(/\/features\/(.+?)\/i18n\//) ||
                           path.match(/\/shared\/ui\/(.+?)\/i18n\//);
    if (namespaceMatch) {
      namespace = namespaceMatch[1]; // 'welcome', 'wallet-connection', 'Button' и т.д.
    } else {
      // Если не удалось определить — пропускаем файл (или можно выдать предупреждение)
      console.warn(`Could not determine namespace for ${path}, skipping`);
      return;
    }
  }

  // Проверяем, поддерживается ли язык
  if (!SUPPORTED_LANGS.includes(lng)) return;

  // Инициализируем запись для языка
  if (!resources[lng]) resources[lng] = {};

  // Добавляем данные в соответствующий namespace
  resources[lng][namespace] = jsonData;
});

// Инициализация i18n
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    supportedLngs: SUPPORTED_LANGS,
    nonExplicitSupportedLngs: true,
    defaultNS: 'common', // если есть common — будет использоваться он
    ns: Object.keys(resources[SUPPORTED_LANGS[0]] || {}), // все найденные неймспейсы
    react: { useSuspense: false },
  });

export default i18n;