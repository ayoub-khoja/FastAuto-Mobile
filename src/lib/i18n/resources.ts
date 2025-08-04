import ar from '@/translations/ar';
import en from '@/translations/en';
import fr from '@/translations/fr';
import tn from '@/translations/tn';

export const resources = {
  en: {
    translation: en,
  },
  ar: {
    translation: ar,
  },
  fr: {
    translation: fr,
  },
  tn: {
    translation: tn,
  },
};

export type Language = keyof typeof resources;
