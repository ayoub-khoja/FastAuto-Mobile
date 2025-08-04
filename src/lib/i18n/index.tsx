import { locale } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';

import { resources } from './resources';
import { getLanguage } from './utils';
export * from './utils';

const initI18n = async () => {
  try {
    const savedLanguage = getLanguage() || locale;

    await i18n.use(initReactI18next).init({
      resources,
      lng: savedLanguage,
      fallbackLng: 'en',
      compatibilityJSON: 'v3', // By default React Native projects does not support Intl

      // allows integrating dynamic values into translations.
      interpolation: {
        escapeValue: false, // escape passed in values to avoid XSS injections
      },
    });

    // Configure RTL for Arabic and Tunisian languages
    const isRTLLanguage = savedLanguage === 'ar' || savedLanguage === 'tn';
    I18nManager.allowRTL(isRTLLanguage);
    I18nManager.forceRTL(isRTLLanguage);
  } catch (error) {}
};

// Initialize i18n
initI18n();

// Check if current language is RTL (Arabic or Tunisian)
export const isRTL: boolean = (() => {
  const currentLang = getLanguage();
  return currentLang === 'ar' || currentLang === 'tn';
})();

export default i18n;
