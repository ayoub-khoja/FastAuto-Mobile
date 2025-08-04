import {
  getExampleNumber,
  parsePhoneNumberFromString,
} from 'libphonenumber-js';
import examples from 'libphonenumber-js/mobile/examples';
import { useCallback } from 'react';

import type { FormData } from '@/types/form-data';

export const usePhoneValidation = () => {
  const validatePhoneNumber = useCallback((phoneNumber: string): string => {
    if (!phoneNumber || phoneNumber.trim().length === 0) {
      return 'Ce champ est obligatoire';
    }

    const phone = parsePhoneNumberFromString(phoneNumber);

    if (!phone) {
      return 'Format invalide';
    }

    if (!phone.isValid()) {
      const countryCode = phone.country;
      let minLength = 8;

      try {
        const exampleNumber = getExampleNumber(countryCode as any, examples);
        if (exampleNumber) {
          const nationalNumber = exampleNumber.nationalNumber;
          minLength = nationalNumber.length;
        }
      } catch (error) {}

      return `Numéro invalide pour ${countryCode}, minLength: ${minLength}`;
    }

    return '';
  }, []);

  const validateFields = useCallback(
    (data: FormData) => {
      const newErrors: Record<string, string> = {};

      if (!data.firstName || data.firstName.trim().length === 0) {
        newErrors.firstName = 'Ce champ est obligatoire';
      } else if (data.firstName.trim().length < 3) {
        newErrors.firstName = 'Le prénom doit contenir au moins 3 caractères';
      }

      if (!data.lastName || data.lastName.trim().length === 0) {
        newErrors.lastName = 'Ce champ est obligatoire';
      } else if (data.lastName.trim().length < 3) {
        newErrors.lastName = 'Le nom doit contenir au moins 3 caractères';
      }

      const phoneError = validatePhoneNumber(data.phoneNumber);
      if (phoneError) {
        newErrors.phoneNumber = phoneError;
      }

      if (!data.company || data.company.trim().length === 0) {
        newErrors.company = 'Ce champ est obligatoire';
      } else if (data.company.trim().length < 2) {
        newErrors.company =
          "Le nom de l'entreprise doit contenir au moins 2 caractères";
      }

      const isValid = Object.keys(newErrors).length === 0;

      return { errors: newErrors, isValid };
    },
    [validatePhoneNumber]
  );

  return { validatePhoneNumber, validateFields };
};
