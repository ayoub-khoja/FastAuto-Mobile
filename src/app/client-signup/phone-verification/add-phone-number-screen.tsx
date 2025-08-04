import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { phoneSchema } from '@/components/schemas/phone-schema';
import { useAddPhoneNumber } from '@/hooks/use-add-phone-number';

import AddPhoneNumberForm from './add-phone-number';

type FormData = { phoneNumber: string };

const AddPhoneNumberScreen = () => {
  const { control, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phoneNumber: '' },
  });

  const { loading, handlePhoneSubmit, goBack } = useAddPhoneNumber();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1">
          <AddPhoneNumberForm
            control={control}
            loading={loading}
            onSubmit={handleSubmit((data) =>
              handlePhoneSubmit(data.phoneNumber)
            )}
            goBack={goBack}
          />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default AddPhoneNumberScreen;
