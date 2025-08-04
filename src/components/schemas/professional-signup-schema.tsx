import { parsePhoneNumberFromString } from 'libphonenumber-js';
import * as z from 'zod';

// Fonction de validation du téléphone avec libphonenumber-js
const validatePhoneNumber = (phoneNumber: string): string => {
  if (!phoneNumber || phoneNumber.trim().length === 0) {
    return 'required';
  }

  // Utiliser libphonenumber-js pour valider le numéro
  const phone = parsePhoneNumberFromString(phoneNumber);

  if (!phone) {
    return 'invalid_phone';
  }

  if (!phone.isValid()) {
    return 'invalid_phone';
  }

  return '';
};

export const professionalSignupSchema = z.object({
  lastName: z
    .string()
    .min(1, { message: 'required' }) // ✅ Ne doit pas être vide
    .refine((val) => val.trim().length > 0, { message: 'required' }) // ✅ Ne doit pas être que des espaces
    .refine((val) => val.trim().length >= 3, { message: 'lastName_min' }), // ✅ Au moins 3 caractères

  firstName: z
    .string()
    .min(1, { message: 'required' }) // ✅ Ne doit pas être vide
    .refine((val) => val.trim().length > 0, { message: 'required' }) // ✅ Ne doit pas être que des espaces
    .refine((val) => val.trim().length >= 3, { message: 'firstName_min' }), // ✅ Au moins 3 caractères

  phoneNumber: z
    .string()
    .min(1, { message: 'required' }) // ✅ Ne doit pas être vide
    .refine((val) => val.trim().length > 0, { message: 'required' }) // ✅ Ne doit pas être que des espaces
    .refine(
      (val) => {
        const error = validatePhoneNumber(val);
        return error === '';
      },
      { message: 'invalid_phone' }
    ), // ✅ Validation avec libphonenumber-js

  company: z
    .string()
    .min(1, { message: 'required' }) // ✅ Ne doit pas être vide
    .refine((val) => val.trim().length > 0, { message: 'required' }) // ✅ Ne doit pas être que des espaces
    .refine((val) => val.trim().length >= 3, { message: 'company_min' }), // ✅ Au moins 2 caractères
});

export type ProfessionalSignupFormData = z.infer<
  typeof professionalSignupSchema
>;
