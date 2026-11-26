import { use as i18nUse } from 'i18next';
import { initReactI18next } from 'react-i18next';

void i18nUse(initReactI18next).init({
  resources: {},
  lng: 'ru',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export * as i18next from 'i18next';

export {
  createTranslation,
  getLanguage,
  setLanguage,
  type TPluralKeys,
  type TUseTranslationResult,
  type TLanguage,
} from '@yandex-infradev/shared/i18next';
