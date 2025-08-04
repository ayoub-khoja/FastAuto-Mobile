import React, { useMemo } from 'react';
import { type Control } from 'react-hook-form';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

import { verifyPhoneCode } from '@/api/auth/verify-phone';
import { codeSchema } from '@/components/schemas/code-schema';
import { CodeInput } from '@/components/ui';
import { useCodeInput } from '@/hooks/use-code-input';
import { translate, type TxKeyPath } from '@/lib';
import { showToast } from '@/lib/use-toast';
import type { FormData } from '@/types/form-data';

import StepButtons from '../stepper/step-buttons';
import { useStepper } from '../stepper/use-form-stepper-provider';

interface StepTwoFormProps {
  control: Control<FormData>;
  phoneNumber: string;
  onStepComplete: () => void;
  initialData?: any;
}

const MainContent = ({
  phoneNumber,
  code,
  inputRefs,
  handleChange,
  handleSubmit,
  isSubmitting,
}: any) => {
  const formattedPhone = useMemo(() => {
    if (!phoneNumber) return '';

    const formatPhoneNumber = (phone: string) => {
      const cleaned = phone.replace(/[^\d+]/g, '');

      if (cleaned.startsWith('+216')) {
        const number = cleaned.substring(4);
        if (number.length === 8) {
          return `+216\n${number.substring(0, 2)} ${number.substring(2, 5)} ${number.substring(5)}`;
        }
      } else if (cleaned.startsWith('216')) {
        const number = cleaned.substring(3);
        if (number.length === 8) {
          return `+216\n${number.substring(0, 2)} ${number.substring(2, 5)} ${number.substring(5)}`;
        }
      }

      return phone;
    };

    return `\u200E${formatPhoneNumber(phoneNumber)}\u200E`;
  }, [phoneNumber]);

  return (
    <View className="mt-4 flex-1 items-center justify-start px-6">
      <Image
        source={require('../../../assets/verif.png')}
        style={{ width: 150, height: 150, marginBottom: 12 }}
        resizeMode="contain"
      />
      <Text className="mb-1 mt-2 text-center text-3xl font-bold text-gray-900">
        {translate('commun.title')}
      </Text>
      <Text
        className="mb-6 text-center text-lg text-gray-500"
        style={{
          direction: 'ltr',
          textAlign: 'center',
          lineHeight: 28,
        }}
      >
        {translate('commun.subtitle' as TxKeyPath, {
          phoneNumber: formattedPhone,
        })}
      </Text>

      <CodeInput
        code={code}
        inputRefs={inputRefs}
        handleChange={handleChange}
        testID="step-two-code-input"
        length={4}
        autoFocus={true}
      />

      <TouchableOpacity
        className="-mt-4"
        onPress={handleSubmit}
        disabled={isSubmitting}
      >
        <Text
          className="text-lg font-bold text-gray-800"
          style={{
            direction: 'ltr',
            textAlign: 'center',
          }}
        >
          {translate('commun.resendCode')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const StepTwoForm = ({ phoneNumber }: StepTwoFormProps) => {
  const { code, inputRefs, isSubmitting, setIsSubmitting, handleChange } =
    useCodeInput();
  const { goNext, goBack } = useStepper();

  const handleSubmit = async () => {
    const verificationCode = code.join('');
    const validation = codeSchema.safeParse({ phoneNumber, verificationCode });

    if (!validation.success) {
      const issue = validation.error.issues[0];
      showToast({
        type: 'error',
        title: translate(`commun.${issue.message}` as TxKeyPath),
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await verifyPhoneCode({ phoneNumber, verificationCode });
      if (result?.success) {
        goNext();
      }
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.errors?.[0]?.detail ||
        translate('commun.invalidVerification') ||
        translate('commun.apiError');
      showToast({
        type: 'error',
        title: apiMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" testID="step-two-form-screen">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className="flex-1">
          <MainContent
            phoneNumber={phoneNumber}
            code={code}
            inputRefs={inputRefs}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        </View>

        <View className=" px-4 pb-10">
          <StepButtons onNext={handleSubmit} onBack={goBack} />
        </View>
      </KeyboardAvoidingView>
      <Toast />
    </SafeAreaView>
  );
};

export default StepTwoForm;
