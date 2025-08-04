import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { verifyUserExistByPhone } from '@/api/posts/verify-user-exist-by-phone';
import {
  type ProfessionalSignupFormData,
  professionalSignupSchema,
} from '@/components/schemas/professional-signup-schema';
import { useStepper } from '@/components/stepper/use-form-stepper-provider';
import { useSafeNavigation } from '@/hooks/use-safe-navigation';
import { translate } from '@/lib';
import { showToast } from '@/lib/use-toast';
import type { FormData } from '@/types/form-data';

export const usePhoneValidation = (onSubmit: (data: FormData) => void) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateAndSubmitPhone = async (phoneNumber: string, formData: any) => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      const response = await verifyUserExistByPhone({
        phone_number: phoneNumber,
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

      onSubmit(formData as FormData);
    } catch (error) {
      showToast({
        type: 'error',
        title: translate('commun.apiError'),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return { validateAndSubmitPhone, isSubmitting };
};

export const useStepOneForm = (
  onSubmit: (data: FormData) => void,
  initialData?: Partial<ProfessionalSignupFormData>
) => {
  const { goBack, isFirstStep } = useStepper();
  const { safeGoBack } = useSafeNavigation();
  const { validateAndSubmitPhone } = usePhoneValidation(onSubmit);

  const {
    control,
    watch,
    trigger,
    formState: { errors },
  } = useForm<ProfessionalSignupFormData>({
    resolver: zodResolver(professionalSignupSchema),
    defaultValues: {
      firstName: initialData?.firstName || '',
      lastName: initialData?.lastName || '',
      phoneNumber: initialData?.phoneNumber || '',
      company: initialData?.company || '',
    },
    mode: 'onChange',
  });

  const handleButtonPress = async () => {
    const isValid = await trigger();
    if (!isValid) return;

    const phoneNumber = watch('phoneNumber');
    const formData = watch();
    await validateAndSubmitPhone(phoneNumber, formData);
  };

  const handleBack = () => {
    if (isFirstStep) {
      safeGoBack('/select-role');
    } else {
      goBack();
    }
  };

  return {
    control,
    errors,
    goBack: handleBack,
    handleButtonPress,
  };
};
