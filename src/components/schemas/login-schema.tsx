import * as z from 'zod';

export const loginSchema = z.object({
  phone: z
    .string({
      required_error: 'phoneError',
    })
    .regex(
      /^[+]?[0-9]{1,4}[ \-]?[0-9]{1,4}[ \-]?[0-9]{1,4}$/,
      'auth.invalidPhone'
    ),
  password: z
    .string({
      required_error: 'passwordError',
    })
    .min(6, 'auth.passwordMinLength'),
});
