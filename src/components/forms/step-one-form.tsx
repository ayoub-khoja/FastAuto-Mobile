import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from 'react-native';

import type { ProfessionalSignupFormData } from '@/components/schemas/professional-signup-schema';
import StepButtons from '@/components/stepper/step-buttons';
import { useStepOneForm } from '@/hooks/use-step-one';
import { translate } from '@/lib';
import type { FormData } from '@/types/form-data';

import { StepOneFields } from './step-one-fields';

interface StepOneFormProps {
  onSubmit: (data: FormData) => void;
  initialData?: Partial<ProfessionalSignupFormData>;
}

const StepOneForm = ({ onSubmit, initialData }: StepOneFormProps) => {
  const { control, errors, goBack, handleButtonPress } = useStepOneForm(
    onSubmit,
    initialData
  );

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      testID="step-one-form-screen"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 items-center justify-start px-6 pt-6">
          <Text className="mb-1 mt-[50px] text-center text-3xl font-bold text-gray-900">
            {translate('professionnalCreateAccount.step1')}
          </Text>

          <StepOneFields control={control} errors={errors} />
        </View>

        <View className="px-4 pb-12">
          <StepButtons onNext={handleButtonPress} onBack={goBack} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

StepOneForm.displayName = 'StepOneForm';

export default StepOneForm;
