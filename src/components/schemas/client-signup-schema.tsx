import * as z from 'zod';

export const clientSignupSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: 'required' }) // ✅ Vérifie que le champ n'est pas vide
    .min(3, { message: 'firstName_min' }), // ✅ Au moins 3 caractères

  lastName: z
    .string()
    .min(1, { message: 'required' }) // ✅ Vérifie que le champ n'est pas vide
    .min(3, { message: 'lastName_min' }), // ✅ Au moins 3 caractères
});

export type ClientSignupFormData = z.infer<typeof clientSignupSchema>;
