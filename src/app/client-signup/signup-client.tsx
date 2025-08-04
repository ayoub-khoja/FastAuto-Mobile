/* eslint-disable max-lines-per-function */
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

import {
  type ClientSignupFormData,
  clientSignupSchema,
} from '@/components/schemas/client-signup-schema';
import { Button, ControlledInput, SafeAreaView } from '@/components/ui';
import { Name } from '@/components/ui/icons/name';
import { Return } from '@/components/ui/icons/return';
import { translate } from '@/lib';

// Composant pour le contenu principal
const MainContent = ({ router, width, control, keyboardHeight }: any) => (
  <ScrollView
    keyboardShouldPersistTaps="handled"
    contentContainerStyle={{
      flexGrow: 1,
      alignItems: 'center',
      padding: Math.max(16, width * 0.04),
      paddingBottom: keyboardHeight > 0 ? keyboardHeight + 80 : 80,
    }}
    showsVerticalScrollIndicator={false}
  >
    <View
      className="absolute z-10"
      style={{
        left: Math.max(16, width * 0.04),
        top: Math.max(16, width * 0.04),
      }}
    >
      <TouchableOpacity onPress={() => router.back()} style={{ padding: 8 }}>
        <Return width={20} height={20} color="#22262B" />
      </TouchableOpacity>
    </View>

    <View
      className="w-full flex-1 items-center"
      style={{ marginTop: Math.max(40, width * 0.1) }}
    >
      <Text
        className="font-bold"
        style={{
          fontSize: Math.min(24, Math.max(20, width * 0.06)),
          marginBottom: Math.max(8, width * 0.02),
        }}
        testID="client-signup-title"
      >
        {translate('login.welcomeMessage')}
      </Text>
      <Text
        className="text-gray-500"
        style={{
          fontSize: Math.min(16, Math.max(14, width * 0.04)),
          marginBottom: Math.max(24, width * 0.06),
        }}
        testID="client-signup-subtitle"
      >
        {translate('login.introMessage')}
      </Text>

      <View
        className="w-full self-center"
        style={{
          marginVertical: Math.max(16, width * 0.04),
          maxWidth: Math.min(448, width * 0.9),
        }}
      >
        <ControlledInput
          control={control}
          name="lastName"
          label={translate('login.lastNameLabel')}
          placeholder={translate('login.lastNamePlaceholder')}
          keyboardType="default"
          leftIcon={<Name />}
          testID="client-signup-lastname-input"
        />
      </View>

      <View
        className="w-full self-center"
        style={{
          marginTop: Math.max(8, width * 0.02),
          maxWidth: Math.min(448, width * 0.9),
        }}
      >
        <ControlledInput
          control={control}
          name="firstName"
          label={translate('login.firstNameLabel')}
          placeholder={translate('login.firstNamePlaceholder')}
          keyboardType="default"
          leftIcon={<Name />}
          testID="client-signup-firstname-input"
        />
      </View>
    </View>
  </ScrollView>
);

// Composant pour le bouton flottant
const FloatingButton = ({ handleSubmit, onSubmit, buttonPosition }: any) => (
  <SafeAreaView
    className="bg-white px-4 pb-4"
    style={{
      position: 'absolute',
      bottom: buttonPosition,
      left: 0,
      right: 0,
    }}
  >
    <Button
      label={translate('login.buttonLabel')}
      variant="yellow"
      size="xl"
      className="py-4"
      onPress={handleSubmit(onSubmit)}
      testID="client-signup-continue-button"
    />
  </SafeAreaView>
);

export default function ClientSignup() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const { phoneNumber, is_from_tunis, city_id, municipality_id } =
    useLocalSearchParams<{
      phoneNumber: string;
      is_from_tunis: string;
      city_id?: string;
      municipality_id?: string;
    }>();

  const { control, handleSubmit } = useForm<ClientSignupFormData>({
    resolver: zodResolver(clientSignupSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
    },
    mode: 'onBlur',
  });

  const onSubmit = (data: ClientSignupFormData) => {
    router.push({
      pathname: '/client-signup/password/change-password',
      params: {
        phoneNumber,
        nom: data.firstName,
        prenom: data.lastName,
        is_from_tunis,
        city_id,
        municipality_id,
      },
    });
  };

  useEffect(() => {
    const showListener = Keyboard.addListener('keyboardDidShow', (e) =>
      setKeyboardHeight(e.endCoordinates.height)
    );
    const hideListener = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardHeight(0)
    );
    return () => {
      hideListener?.remove();
      showListener?.remove();
    };
  }, []);

  const buttonPosition = keyboardHeight > 0 ? keyboardHeight + -20 : 20;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1 bg-white"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View testID="client-signup-screen" className="flex-1">
          <MainContent
            router={router}
            width={width}
            control={control}
            keyboardHeight={keyboardHeight}
          />

          <FloatingButton
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            buttonPosition={buttonPosition}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
