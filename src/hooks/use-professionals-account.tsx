import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import type { FormData } from '@/types/form-data';

export const useProfessionalAccount = () => {
  const { control, handleSubmit, setError, watch, setValue } =
    useForm<FormData>({
      defaultValues: {},
    });

  const { t } = useTranslation();

  const onSubmit = async (_data: FormData) => {
    try {
    } catch (error) {
      setError('phoneNumber', {
        type: 'manual',
        message: t('errorSubmission'),
      });
    }
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    setValue,
    watch,
  };
};
