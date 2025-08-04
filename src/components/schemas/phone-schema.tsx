import { parsePhoneNumberFromString } from 'libphonenumber-js';
import * as z from 'zod';

export const phoneSchema = z.object({
  phoneNumber: z.string().superRefine((val, ctx) => {
    if (!val || val.trim() === '+216') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'required',
      });
      return;
    }

    const phone = parsePhoneNumberFromString(val);
    if (!phone || !phone.isValid()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'invalid_phone',
      });
    }
  }),
});
