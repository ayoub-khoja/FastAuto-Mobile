import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  TouchableWithoutFeedback,
  useWindowDimensions,
  View,
} from 'react-native';

import { usePasswordForm } from '@/hooks/use-password-form';

import { PasswordHeader } from './password-header';
import PasswordInputSection from './password-input-section';
import { PasswordSubmitButton } from './password-submit-button';

const MainContent = ({
  router,
  width,
  control,
  errors,
  watchPassword,
  watchConfirmPassword,
  showErrors,
  setIsNewPasswordVisible,
  isNewPasswordVisible,
  setIsConfirmPasswordVisible,
  isConfirmPasswordVisible,
  keyboardHeight,
}: any) => (
  <ScrollView
    className="flex-1"
    style={{
      paddingHorizontal: Math.max(16, width * 0.04),
      paddingTop: Math.max(40, width * 0.1),
    }}
    contentContainerStyle={{
      flexGrow: 1,
      paddingBottom: keyboardHeight > 0 ? keyboardHeight + 80 : 80,
    }}
    keyboardShouldPersistTaps="handled"
    showsVerticalScrollIndicator={false}
    testID="password-screen-scroll"
  >
    <PasswordHeader onBackPress={() => router.back()} width={width} />
    <PasswordInputSection
      control={control}
      errors={errors}
      watchPassword={watchPassword}
      watchConfirmPassword={watchConfirmPassword}
      showErrors={showErrors}
      setIsNewPasswordVisible={setIsNewPasswordVisible}
      isNewPasswordVisible={isNewPasswordVisible}
      setIsConfirmPasswordVisible={setIsConfirmPasswordVisible}
      isConfirmPasswordVisible={isConfirmPasswordVisible}
    />
  </ScrollView>
);

const FloatingButton = ({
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
  buttonPosition,
}: any) => (
  <SafeAreaView
    className="bg-white px-4 pb-4"
    style={{
      position: 'absolute',
      bottom: buttonPosition,
      left: 0,
      right: 0,
    }}
  >
    <PasswordSubmitButton
      width={width}
      watchPassword={watchPassword}
      setShowErrors={setShowErrors}
      trigger={trigger}
      handleSubmit={handleSubmit}
      nom={nom}
      prenom={prenom}
      phoneNumber={phoneNumber}
      is_from_tunis={is_from_tunis}
      city_id={city_id}
      municipality_id={municipality_id}
    />
  </SafeAreaView>
);

export default function ChangePassword() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const { phoneNumber, nom, prenom, is_from_tunis, city_id, municipality_id } =
    useLocalSearchParams<{
      phoneNumber: string;
      nom: string;
      prenom: string;
      is_from_tunis: string;
      city_id?: string;
      municipality_id?: string;
    }>();

  const {
    control,
    handleSubmit,
    errors,
    showErrors,
    setShowErrors,
    trigger,
    watchPassword,
    watchConfirmPassword,
    isNewPasswordVisible,
    setIsNewPasswordVisible,
    isConfirmPasswordVisible,
    setIsConfirmPasswordVisible,
  } = usePasswordForm();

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

  const buttonPosition = keyboardHeight > 0 ? keyboardHeight + 16 : 20;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      testID="password-screen"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1">
          <MainContent
            router={router}
            width={width}
            control={control}
            errors={errors}
            watchPassword={watchPassword}
            watchConfirmPassword={watchConfirmPassword}
            showErrors={showErrors}
            setIsNewPasswordVisible={setIsNewPasswordVisible}
            isNewPasswordVisible={isNewPasswordVisible}
            setIsConfirmPasswordVisible={setIsConfirmPasswordVisible}
            isConfirmPasswordVisible={isConfirmPasswordVisible}
            keyboardHeight={keyboardHeight}
          />

          <FloatingButton
            width={width}
            watchPassword={watchPassword}
            setShowErrors={setShowErrors}
            trigger={trigger}
            handleSubmit={handleSubmit}
            nom={nom}
            prenom={prenom}
            phoneNumber={phoneNumber}
            is_from_tunis={is_from_tunis}
            city_id={city_id}
            municipality_id={municipality_id}
            buttonPosition={buttonPosition}
          />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
