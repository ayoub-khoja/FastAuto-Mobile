import { router } from 'expo-router';

import { verifyPhoneCode } from '@/api/auth/verify-phone';
import { codeSchema } from '@/components/schemas/code-schema';
import { translate, type TxKeyPath } from '@/lib';
import { showToast } from '@/lib/use-toast';

export async function handleCodeVerification({
  code,
  phoneNumber,
  setIsSubmitting,
}: {
  code: string[];
  phoneNumber: string;
  setIsSubmitting: (b: boolean) => void;
}) {
  const verificationCode = code.join('');
  const validation = codeSchema.safeParse({ phoneNumber, verificationCode });

  if (!validation.success) {
    const issue = validation.error.issues[0];
    showToast({
      type: 'error',
      title: translate(`commun.${issue.message}` as TxKeyPath),
    });
    return;
  }

  setIsSubmitting(true);
  try {
    const result = await verifyPhoneCode({ phoneNumber, verificationCode });
    if (result?.success) {
      router.push(
        `/client-signup/city/choose-city?phoneNumber=${encodeURIComponent(phoneNumber)}` as any
      );
    }
  } catch (error: any) {
    const apiMessage =
      error?.response?.data?.errors?.[0]?.detail ||
      translate('commun.invalidVerification') ||
      translate('commun.apiError');
    showToast({
      type: 'error',
      title: apiMessage,
    });
  } finally {
    setIsSubmitting(false);
  }
}
