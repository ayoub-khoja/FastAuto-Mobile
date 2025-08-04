import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';

import {
  PasswordRules,
  type PasswordRulesStatus,
} from '@/components/password-rules';
import { type PasswordFormData } from '@/components/schemas/password-creation';
import { ControlledInput } from '@/components/ui';
import { translate } from '@/lib';

interface Props {
  control: any;
  errors: any;
  watchPassword: string;
  watchConfirmPassword: string;
  showErrors: boolean;
  isNewPasswordVisible: boolean;
  setIsNewPasswordVisible: React.Dispatch<React.SetStateAction<boolean>>;
  isConfirmPasswordVisible: boolean;
  setIsConfirmPasswordVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

interface FieldConfig {
  name: keyof PasswordFormData;
  placeholder: string;
  visible: boolean;
  toggle: () => void;
  label: string;
  testID: string;
}

const PasswordInputSection: React.FC<Props> = ({
  control,

  watchPassword,

  isNewPasswordVisible,
  setIsNewPasswordVisible,
  isConfirmPasswordVisible,
  setIsConfirmPasswordVisible,
}) => {
  const status: PasswordRulesStatus = {
    length: watchPassword.length >= 8,
    letterAndNumber:
      /[A-Za-z]/.test(watchPassword) && /[0-9]/.test(watchPassword),
    specialChar: /[#?!$&@]/.test(watchPassword),
  };

  const renderField = (config: FieldConfig) => (
    <ControlledInput
      control={control}
      name={config.name}
      placeholder={config.placeholder}
      label={config.label}
      secureTextEntry={!config.visible}
      testID={config.testID}
      leftIcon={
        <Image
          source={require('@/../assets/password-icon.png')}
          style={{ width: 20, height: 20 }}
        />
      }
      rightIcon={
        <TouchableOpacity onPress={config.toggle}>
          <Ionicons
            name={config.visible ? 'eye' : 'eye-off'}
            size={20}
            color="#000"
          />
        </TouchableOpacity>
      }
    />
  );

  return (
    <View testID="password-input-section-container">
      <View className="mb-6">
        {renderField({
          name: 'password',
          placeholder: translate('password.placeholderPassword'),
          visible: isNewPasswordVisible,
          toggle: () => setIsNewPasswordVisible(!isNewPasswordVisible),
          label: translate('password.newPassword'),
          testID: 'password-input',
        })}
        <View className="mt-2">
          <PasswordRules status={status} />
        </View>
      </View>
      <View className="mb-6">
        {renderField({
          name: 'confirmPassword',
          placeholder: translate('password.placeholderConfirm'),
          visible: isConfirmPasswordVisible,
          toggle: () => setIsConfirmPasswordVisible(!isConfirmPasswordVisible),
          label: translate('password.confirmPassword'),
          testID: 'confirm-password-input',
        })}
      </View>
    </View>
  );
};

export default PasswordInputSection;
