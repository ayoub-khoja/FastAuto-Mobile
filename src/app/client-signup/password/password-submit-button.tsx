import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui';
import { translate } from '@/lib';
import { showToast } from '@/lib/use-toast';

import { onChangePasswordSubmit } from './change-password-submit';

type PasswordSubmitButtonProps = {
  width: number;
  watchPassword: string;
  setShowErrors: (show: boolean) => void;
  trigger: () => Promise<boolean>;
  handleSubmit: (callback: (data: any) => void) => () => void;
  nom: string;
  prenom: string;
  phoneNumber: string;
  is_from_tunis: string;
  city_id?: string;
  municipality_id?: string;
};

export function PasswordSubmitButton({
  width,
  watchPassword,
  setShowErrors,
  trigger,
  handleSubmit,
  nom,
  prenom,
  phoneNumber,
  is_from_tunis,
  city_id,
  municipality_id,
}: PasswordSubmitButtonProps) {
  const handlePress = async () => {
    setShowErrors(true);
    if (!watchPassword || watchPassword.trim() === '') {
      showToast({
        type: 'error',
        title: translate('password.required'),
      });
      return;
    }
    const isValid = await trigger();
    if (isValid)
      handleSubmit((data) =>
        onChangePasswordSubmit({
          data,
          nom,
          prenom,
          phoneNumber,
          is_from_tunis,
          city_id,
          municipality_id,
        })
      )();
  };

  return (
    <SafeAreaView
      className="w-full"
      style={{ marginTop: Math.max(16, width * 0.04) }}
    >
      <Button
        label={translate('password.button')}
        size="xl"
        variant="yellow"
        className="py-4"
        onPress={handlePress}
        testID="create-account-button"
      />
    </SafeAreaView>
  );
}
