import * as z from 'zod';

export const passwordSchema = z
  .object({
    oldPassword: z.string().min(8, 'Au moins 8 caractères'),
    password: z
      .string()
      .min(8, 'Au moins 8 caractères')
      .max(12, 'Maximum 12 caractères')
      .regex(/[A-Za-z]/, 'Au moins une lettre')
      .regex(/\d/, 'Au moins un chiffre')
      .regex(/[#?!$&@]/, 'Au moins un caractère spécial (# ? ! $ & @)'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Les mots de passe ne correspondent pas',
    path: ['confirmPassword'],
  });
