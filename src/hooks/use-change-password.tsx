import { useState } from 'react';
import { Alert } from 'react-native';

import { resetPassword } from '@/api/posts/reset-password-data';
import { validatePassword } from '@/components/schemas/password-validation';

export const useChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isCurrentPasswordVisible, setIsCurrentPasswordVisible] =
    useState(false);
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [passwordValid, setPasswordValid] = useState({
    letterCount: false,
    letterNumber: false,
    specialChar: false,
  });

  const handlePasswordChange = (password: string) => {
    setNewPassword(password);
    const validation = validatePassword(password);
    setPasswordValid(validation);
  };

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.');
      return;
    }

    try {
      await resetPassword({
        oldPassword: currentPassword,
        newPassword: newPassword,
        confirmNewPassword: confirmPassword,
      });

      Alert.alert('Succès', 'Mot de passe mis à jour avec succès');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      console.error('Error resetting password:', error);
      Alert.alert(
        'Erreur',
        'Une erreur est survenue lors de la mise à jour du mot de passe.'
      );
    }
  };

  return {
    currentPassword,
    newPassword,
    confirmPassword,
    isCurrentPasswordVisible,
    isNewPasswordVisible,
    isConfirmPasswordVisible,
    passwordValid,
    setCurrentPassword,
    handlePasswordChange,
    setConfirmPassword,
    setIsCurrentPasswordVisible,
    setIsNewPasswordVisible,
    setIsConfirmPasswordVisible,
    handleChangePassword,
  };
};
