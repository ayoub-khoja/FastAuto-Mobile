/* eslint-disable max-lines-per-function */
import { zodResolver } from '@hookform/resolvers/zod';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp } from '@react-native-firebase/app';
import {
  AuthorizationStatus,
  getMessaging,
} from '@react-native-firebase/messaging';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, type SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Image, PermissionsAndroid, Platform } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import type * as z from 'zod';

import { type LoginPayload, loginWithPhone } from '@/api/auth/auth-prof';
import {
  Button,
  Checkbox,
  ControlledInput,
  LanguageSelector,
  Text,
  View,
} from '@/components/ui';
import { translate, type TxKeyPath, useAuth } from '@/lib';
import { setupNotifications } from '@/lib/firebase';

import { loginSchema } from './schemas/login-schema';
import PhoneNumberInput from './ui/input.phone';
export type FormType = z.infer<typeof loginSchema>;
export type LoginFormProps = {
  onSubmit?: SubmitHandler<FormType>;
};
async function requestUserPermission() {
  console.log('Requesting permission...');

  // If the platform is Android, handle the Android 13+ permission explicitly
  if (Platform.OS === 'android') {
    // For Android 13 (API level 33) and above, request the POST_NOTIFICATIONS permission
    if (Platform.Version >= 33) {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('POST_NOTIFICATIONS permission granted');
          return true;
        } else {
          console.log('POST_NOTIFICATIONS permission denied');
          return false;
        }
      } catch (err) {
        console.warn('Permission error:', err);
        return false;
      }
    }
  }

  // Request notification permission from Firebase
  const messaging = getMessaging(getApp());

  const authStatus = await messaging.requestPermission();
  console.log('Authorization status:', authStatus);

  const enabled =
    authStatus === AuthorizationStatus.AUTHORIZED ||
    authStatus === AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Notification permission granted');
    return true;
  } else {
    console.log('Notification permission denied');
    return false;
  }
}

export const LoginForm = () => {
  const {
    handleSubmit,
    control,
    setError,
    formState: { errors, isValid },
  } = useForm<FormType>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  });
  const { t } = useTranslation();
  const [isChecked, setIsChecked] = useState(false);
  const router = useRouter();
  const signIn = useAuth.use.signIn(); // Hook pour la gestion de l'authentification

  const handleCheckboxChange = (checked: boolean) => {
    setIsChecked(checked);
  };
  const handleForgotPasswordClick = () => {
    router.push('/reset-password/step-one/phone-input');
  };
  const handleLoginSubmit: SubmitHandler<FormType> = async (data) => {
    try {
      const loginData: LoginPayload = {
        phoneNumber: data.phone,
        password: data.password,
      };
      const result = await loginWithPhone(loginData);
      if (result.data?.access && result.data?.refresh) {
        await AsyncStorage.setItem('accessToken', result.data.access);
        await AsyncStorage.setItem('refreshToken', result.data.refresh);
        await AsyncStorage.setItem('userId', result.data.user.id.toString());
        signIn(result.data);
        console.log(result.data.user.userType);
        if (result.data.user.userType === 'Client') {
          router.push('/(client)/home-client');
        } else {
          router.push('/(professionals)/home-pro');
        }
        const granted = await requestUserPermission();
        if (granted) {
          setupNotifications(); // This line is removed as per the edit hint
        } else {
          console.error('failed token status');
        }
      } else {
        setError('password', { message: t('commun.invalidCredentials') });
      }
    } catch (error: any) {
      setError('password', { message: t('commun.invalidCredentials') });
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior="padding"
      keyboardVerticalOffset={10}
      testID="login-form-container"
    >
      <View className="flex-1 p-6">
        {/* Language Selector */}
        <View className="-mt-8 mb-8 flex-row items-center justify-between">
          <Image
            source={require('@/../assets/logo-login.png')}
            style={{ width: 130, height: 100 }}
            resizeMode="contain"
            testID="login-logo"
          />
          <LanguageSelector />
        </View>

        <View className="mb-8 mt-10 items-center">
          <Text testID="form-title" className="text-center text-3xl font-bold">
            {translate('login.trust_fast_auto')}
          </Text>
        </View>
        <View className="mb-6 items-center">
          <Controller
            control={control}
            name="phone"
            render={({ field: { onChange, value } }) => (
              <PhoneNumberInput
                value={value}
                onChange={onChange}
                testID="login-phone-input"
              />
            )}
          />
          {errors.phone && (
            <Text
              className="text-align-left mt-2 text-red-500"
              testID="login-phone-error"
            >
              {translate(errors.phone.message as TxKeyPath)}
            </Text>
          )}
        </View>
        <View className="mb-6 items-center">
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <ControlledInput
                testID="password-input"
                label={translate('login.password_label')}
                placeholder={translate('login.password_label')}
                secureTextEntry={true}
                value={value}
                onChangeText={onChange}
                name="password"
                control={control}
              />
            )}
          />
        </View>
        <View className="mb-6 flex-row items-center justify-end">
          <Checkbox
            checked={isChecked}
            onChange={handleCheckboxChange}
            accessibilityLabel="Forgot password checkbox"
            testID="login-forgot-password-checkbox"
          />
          <TouchableOpacity
            onPress={handleForgotPasswordClick}
            testID="login-forgot-password-button"
          >
            <Text className="ml-2 text-right font-bold text-red-500">
              {translate('login.forgot_password')}
            </Text>
          </TouchableOpacity>
        </View>
        <Button
          label={translate('login.continue_button')}
          variant="dark"
          size="xl"
          className="mt-6 py-4"
          textClassName="text-white"
          style={{ backgroundColor: '#22262B' }}
          onPress={handleSubmit(handleLoginSubmit)}
          disabled={!isValid}
          testID="login-continue-button"
        />
        <View className="mt-4 items-center justify-center">
          <Text
            className="text-center text-gray-500"
            testID="login-no-account-text"
          >
            {translate('login.no_account_text')}
          </Text>
        </View>
        <Button
          label={translate('login.sign_up_button')}
          variant="yellow"
          size="xl"
          className="mt-2 py-4"
          onPress={() => {
            router.replace('/select-role');
          }}
          testID="login-signup-button"
        />
      </View>
    </KeyboardAvoidingView>
  );
};
