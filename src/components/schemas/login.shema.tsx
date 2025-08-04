import * as z from 'zod';

export const loginSchema = z.object({
  phone: z
    .string()
    .min(8, {
      message: 'Le numéro de téléphone doit contenir au moins 8 chiffres.',
    })
    .regex(/^\d+$/, { message: 'Le numéro de téléphone est incorrect.' }),

  password: z.string().min(1, { message: 'Le mot de passe est incorrect.' }),
});
