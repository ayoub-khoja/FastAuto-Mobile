import { useState } from 'react';

export const useChangePassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  const checkPasswordValid = (password: string) => {
    const letterCount = password.length >= 8 && password.length <= 12;
    const letterNumber = /[A-Za-z]/.test(password) && /[0-9]/.test(password);
    const specialChar = /[?!$&@]/.test(password);
    return { letterCount, letterNumber, specialChar };
  };

  const passwordValid = checkPasswordValid(newPassword);

  const isPasswordValid =
    passwordValid.letterCount &&
    passwordValid.letterNumber &&
    passwordValid.specialChar;

  const passwordsMatch = newPassword === confirmPassword;

  const handlePasswordChange = (value: string) => {
    setNewPassword(value);
  };

  const handleChangePassword = async () => {
    if (!isPasswordValid || !passwordsMatch) return;
  };

  return {
    newPassword,
    confirmPassword,
    isNewPasswordVisible,
    isConfirmPasswordVisible,
    setIsNewPasswordVisible,
    setIsConfirmPasswordVisible,
    setConfirmPassword,
    handlePasswordChange,
    passwordValid,
    isPasswordValid,
    passwordsMatch,
    handleChangePassword,
  };
};
