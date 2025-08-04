import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import {
  passwordCreationSchema,
  type PasswordFormData,
} from '@/components/schemas/password-creation';

export const usePasswordForm = () => {
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    trigger,
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordCreationSchema),
    mode: 'onBlur',
  });

  return {
    control,
    handleSubmit,
    errors,
    showErrors,
    setShowErrors,
    trigger,
    watchPassword: watch('password', ''),
    watchConfirmPassword: watch('confirmPassword', ''),
    isNewPasswordVisible,
    setIsNewPasswordVisible,
    isConfirmPasswordVisible,
    setIsConfirmPasswordVisible,
  };
};
