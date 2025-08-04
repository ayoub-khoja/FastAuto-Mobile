import * as z from 'zod';

export const codeSchema = z.object({
  phoneNumber: z.string().min(1, { message: 'apiError' }),
  verificationCode: z.string().regex(/^\d{4}$/, { message: 'invalidCode' }),
});
