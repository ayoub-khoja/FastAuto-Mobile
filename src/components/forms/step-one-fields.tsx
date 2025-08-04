import React from 'react';
import { Controller } from 'react-hook-form';
import { Text, View } from 'react-native';

import type { ProfessionalSignupFormData } from '@/components/schemas/professional-signup-schema';
import { ControlledInput } from '@/components/ui';
import PhoneNumberInput from '@/components/ui/input.phone';
import { translate, type TxKeyPath } from '@/lib';

interface StepOneFieldsProps {
  control: any;
  errors: any;
}

export const StepOneFields: React.FC<StepOneFieldsProps> = ({
  control,
  errors,
}) => {
  return (
    <View className="mt-8 w-full">
      <ControlledInput
        control={control}
        name="firstName"
        label={translate('professionnalCreateAccount.stepOneForm.firstName')}
        placeholder={translate(
          'professionnalCreateAccount.stepOneForm.placeholder.firstName'
        )}
        testID="firstName"
        className="font-semibold"
        error={
          errors.firstName?.message
            ? translate(`commun.${errors.firstName.message}` as TxKeyPath)
            : undefined
        }
      />

      <View className="mb-3" />

      <ControlledInput
        control={control}
        name="lastName"
        label={translate('professionnalCreateAccount.stepOneForm.lastName')}
        placeholder={translate(
          'professionnalCreateAccount.stepOneForm.placeholder.lastName'
        )}
        testID="lastName"
        className="font-semibold"
        error={
          errors.lastName?.message
            ? translate(`commun.${errors.lastName.message}` as TxKeyPath)
            : undefined
        }
      />

      <View className="mb-3" />

      <View className="mb-6">
        <Controller<ProfessionalSignupFormData>
          control={control}
          name="phoneNumber"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <View>
              <PhoneNumberInput
                value={value}
                onChange={onChange}
                error={!!error}
                testID="phoneNumber"
              />
              {error?.message && (
                <Text className="mt-1 text-sm text-red-500">
                  {translate(`commun.${error.message}` as TxKeyPath) ||
                    error.message}
                </Text>
              )}
            </View>
          )}
        />
      </View>

      <View className="mb-3" />

      <ControlledInput
        control={control}
        name="company"
        label={translate('professionnalCreateAccount.stepOneForm.company')}
        placeholder={translate(
          'professionnalCreateAccount.stepOneForm.placeholder.company'
        )}
        testID="company"
        className="font-semibold"
        error={
          errors.company?.message
            ? translate(`commun.${errors.company.message}` as TxKeyPath)
            : undefined
        }
      />
    </View>
  );
};

StepOneFields.displayName = 'StepOneFields';
