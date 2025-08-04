import { verifyUserExistByPhone } from '@/api/posts/verify-user-exist-by-phone';
import { translate } from '@/lib';
import { showToast } from '@/lib/use-toast';

export const validateAndSubmitPhone = async (
  watchPhoneNumber: string,
  trigger: () => Promise<boolean>,
  handleFormSubmit: () => void,
  setIsSubmitting: (value: boolean) => void,
  isSubmitting: boolean
) => {
  if (isSubmitting) return;

  const isValid = await trigger();
  if (!isValid) return;

  try {
    setIsSubmitting(true);
    const response = await verifyUserExistByPhone({
      phone_number: watchPhoneNumber,
    });

    if (
      response?.success === true &&
      response?.message?.toLowerCase().includes('user exists')
    ) {
      showToast({
        type: 'error',
        title: translate('commun.already_used'),
      });
      return;
    }

    handleFormSubmit();
  } catch (error) {
    showToast({
      type: 'error',
      title: translate('commun.apiError'),
    });
  } finally {
    setIsSubmitting(false);
  }
};
