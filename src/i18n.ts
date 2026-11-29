import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en/translation.json';
import hi from './locales/hi/translation.json';
import kn from './locales/kn/translation.json';
import mr from './locales/mr/translation.json';

export const LANGUAGE_STORAGE_KEY = 'maalcheck_language';
export const supportedLanguages = ['en', 'hi', 'mr', 'kn'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const languageNames: Record<SupportedLanguage, string> = {
  en: 'English',
  hi: 'हिन्दी',
  mr: 'मराठी',
  kn: 'ಕನ್ನಡ',
};

export function isSupportedLanguage(
  language: string | null,
): language is SupportedLanguage {
  return supportedLanguages.some((supportedLanguage) => supportedLanguage === language);
}

const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
const initialLanguage = isSupportedLanguage(storedLanguage)
  ? storedLanguage
  : 'en';

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    mr: { translation: mr },
    kn: { translation: kn },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  supportedLngs: supportedLanguages,
  load: 'languageOnly',
  initAsync: false,
  interpolation: {
    escapeValue: false,
  },
});

document.documentElement.lang = initialLanguage;
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});

export function changeAppLanguage(language: SupportedLanguage) {
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  return i18n.changeLanguage(language);
}

export default i18n;
