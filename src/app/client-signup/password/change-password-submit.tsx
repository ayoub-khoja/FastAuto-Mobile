/* eslint-disable max-lines-per-function */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

import { loginWithPhone } from '@/api/auth/auth-prof';
import { createClientUser } from '@/api/posts/add-client-account';
import { createPasswordByPhone } from '@/api/posts/create-password';
import { translate, useAuth } from '@/lib';
import { showToast } from '@/lib/use-toast';

export async function onChangePasswordSubmit({
  data,
  nom,
  prenom,
  phoneNumber,
  is_from_tunis,
  city_id,
  municipality_id,
}: {
  data: any;
  nom: string;
  prenom: string;
  phoneNumber: string;
  is_from_tunis: string;
  city_id?: string;
  municipality_id?: string;
}) {
  try {
    const payload: any = {
      first_name: nom,
      last_name: prenom,
      phone_number: phoneNumber,
      password: data.password,
      confirmPassword: data.confirmPassword,
      is_from_tunis: is_from_tunis === 'true',
    };
    if (is_from_tunis === 'true') {
      payload.municipality_id = municipality_id
        ? parseInt(municipality_id)
        : undefined;
    } else {
      payload.city_id = city_id ? parseInt(city_id) : undefined;
      payload.municipality_id = municipality_id
        ? parseInt(municipality_id)
        : undefined;
    }

    await createClientUser(payload);
    await createPasswordByPhone({
      phoneNumber,
      password: data.password,
      confirmPassword: data.confirmPassword,
    });

    const loginResult = await loginWithPhone({
      phoneNumber,
      password: data.password,
    });

    if (loginResult.data?.access && loginResult.data?.refresh) {
      await AsyncStorage.setItem('accessToken', loginResult.data.access);
      await AsyncStorage.setItem('refreshToken', loginResult.data.refresh);
      await AsyncStorage.setItem('userId', loginResult.data.user.id.toString());

      const signIn = useAuth.getState().signIn;
      signIn(loginResult.data);
    }

    showToast({
      type: 'success',
      title: translate('password.createAccount'),
    });
    router.replace('/(client)/home-client' as any);
  } catch (error: any) {
    let errorMessage = error?.message || translate('commun.apiError');
    if (
      typeof errorMessage === 'string' &&
      errorMessage.startsWith('password.')
    ) {
      errorMessage = translate(errorMessage as any);
    }
    showToast({
      type: 'error',
      title: errorMessage,
    });
  }
}
