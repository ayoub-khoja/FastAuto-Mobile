import type TranslateOptions from 'i18next';
import i18n from 'i18next';
import memoize from 'lodash.memoize';
import { useCallback } from 'react';
import { DevSettings, I18nManager, Platform } from 'react-native';
import { useMMKVString } from 'react-native-mmkv';
import RNRestart from 'react-native-restart';

import { storage } from '../storage';
import type { Language, resources } from './resources';
import type { RecursiveKeyOf } from './types';

type DefaultLocale = typeof resources.en.translation;
export type TxKeyPath = RecursiveKeyOf<DefaultLocale>;

export const LOCAL = 'local';

export const getLanguage = () => storage.getString(LOCAL); // 'Marc' getItem<Language | undefined>(LOCAL);

export const translate = memoize(
  (key: TxKeyPath, options = undefined) => {
    try {
      // Vérifier si i18n est initialisé
      if (!i18n.isInitialized) {
        console.warn('i18n not initialized yet, returning key:', key);
        return key;
      }

      const result = i18n.t(key, options);

      // Vérification de sécurité : s'assurer que le résultat est une chaîne
      if (typeof result === 'string') {
        return result;
      }

      // Si le résultat est un objet, c'est probablement le problème {ar, en, fr}
      if (typeof result === 'object' && result !== null) {
        console.warn('translate returned object for key:', key, result);
        // Essayer de récupérer la valeur pour la langue actuelle
        const currentLang = i18n.language || 'en';
        const resultObj = result as any;
        if (
          resultObj[currentLang] &&
          typeof resultObj[currentLang] === 'string'
        ) {
          return resultObj[currentLang];
        }
        // Fallback vers anglais
        if (resultObj.en && typeof resultObj.en === 'string') {
          return resultObj.en;
        }
      }

      return key;
    } catch (error) {
      console.warn('Error in translate function:', error, 'key:', key);
      return key;
    }
  },
  (key: TxKeyPath, options: typeof TranslateOptions) =>
    options ? key + JSON.stringify(options) : key
);

export const changeLanguage = (lang: Language) => {
  i18n.changeLanguage(lang);
  if (lang === 'ar' || lang === 'tn') {
    I18nManager.forceRTL(true);
  } else {
    I18nManager.forceRTL(false);
  }
  if (Platform.OS === 'ios' || Platform.OS === 'android') {
    if (__DEV__) DevSettings.reload();
    else RNRestart.restart();
  } else if (Platform.OS === 'web') {
    window.location.reload();
  }
};

export const useSelectedLanguage = () => {
  const [language, setLang] = useMMKVString(LOCAL);

  const setLanguage = useCallback(
    (lang: Language) => {
      setLang(lang);
      if (lang !== undefined) changeLanguage(lang as Language);
    },
    [setLang]
  );

  return { language: language as Language, setLanguage };
};
