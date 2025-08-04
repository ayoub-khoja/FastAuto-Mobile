import * as z from 'zod';

export const passwordCreationSchema = z
  .object({
    password: z
      .string()
      .min(1, { message: 'required' })
      .min(8, { message: 'passwordLength' })
      .regex(/[a-z]/, { message: 'passwordLowercase' })
      .regex(/[A-Z]/, { message: 'passwordUppercase' })
      .regex(/[0-9]/, { message: 'passwordDigit' })
      .regex(/[^a-zA-Z0-9]/, { message: 'passwordSpecialChar' }),
    confirmPassword: z.string().min(1, { message: 'password.confirmRequired' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'passwordMismatch',
    path: ['confirmPassword'],
  });

export type PasswordFormData = z.infer<typeof passwordCreationSchema>;
