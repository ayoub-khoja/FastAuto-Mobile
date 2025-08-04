import i18n from 'i18next';

/**
 * Extrait la valeur traduite d'un objet multilingue ou retourne la chaîne directement
 * @param value - L'objet multilingue ou chaîne
 * @param fallback - Valeur par défaut si aucune traduction n'est trouvée
 * @returns La chaîne traduite
 */
export const getTranslatedValue = (
  value: any,
  fallback: string = ''
): string => {
  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'object' && value !== null) {
    const currentLang = i18n.language || 'en';

    if (value[currentLang] && typeof value[currentLang] === 'string') {
      return value[currentLang];
    }

    if (value.fr && typeof value.fr === 'string') {
      return value.fr;
    }
    if (value.en && typeof value.en === 'string') {
      return value.en;
    }
    if (value.ar && typeof value.ar === 'string') {
      return value.ar;
    }
  }

  return fallback;
};
