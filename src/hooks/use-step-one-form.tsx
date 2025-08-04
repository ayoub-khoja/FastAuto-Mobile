import { useCallback, useEffect, useState } from 'react';

import { usePhoneValidation } from '@/components/forms/step-one-validation';
import type { FormData } from '@/types/form-data';

export const useStepOneForm = (onSubmit: (data: FormData) => Promise<void>) => {
  const [localFormData, setLocalFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    company: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { validatePhoneNumber, validateFields } = usePhoneValidation();

  useEffect(() => {}, [showErrors, errors]);

  const handleInputChange = useCallback(
    (field: keyof FormData, value: string) => {
      setLocalFormData((prev) => ({ ...prev, [field]: value }));

      if (field === 'phoneNumber') {
        const phoneError = validatePhoneNumber(value);
        setErrors((prev) => ({ ...prev, phoneNumber: phoneError }));
      } else if (errors[field]) {
        let isValidNow = false;

        switch (field) {
          case 'firstName':
            isValidNow = !!(value && value.trim().length >= 3);
            break;
          case 'lastName':
            isValidNow = !!(value && value.trim().length >= 3);
            break;
          case 'company':
            isValidNow = !!(value && value.trim().length >= 2);
            break;
        }

        if (isValidNow) {
          setErrors((prev) => ({ ...prev, [field]: '' }));
        }
      }
    },
    [errors, validatePhoneNumber]
  );

  const handlePhoneChange = useCallback(
    (value: string) => {
      setLocalFormData((prev) => ({ ...prev, phoneNumber: value }));
      const phoneError = validatePhoneNumber(value);
      setErrors((prev) => ({ ...prev, phoneNumber: phoneError }));
    },
    [validatePhoneNumber]
  );

  const handleSubmit = useCallback(() => {
    setShowErrors(true);
    const { errors: validationErrors, isValid } = validateFields(localFormData);
    setErrors(validationErrors);

    if (!isValid) return;

    setIsSubmitting(true);
    onSubmit(localFormData)
      .then(() => {})
      .catch((_error) => {})
      .finally(() => {
        setIsSubmitting(false);
      });
  }, [localFormData, validateFields, onSubmit]);

  return {
    formData: localFormData,
    errors,
    showErrors,
    isSubmitting,
    handleInputChange,
    handlePhoneChange,
    handleSubmit,
  };
};
