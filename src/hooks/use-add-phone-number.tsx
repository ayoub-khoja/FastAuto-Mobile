import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useWindowDimensions } from 'react-native';

import { verifyUserExistByPhone } from '@/api/posts/verify-user-exist-by-phone';
import { translate } from '@/lib';
import { showToast } from '@/lib/use-toast';

export function useAddPhoneNumber() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { width } = useWindowDimensions();

  const getTranslatedError = (msg?: string) => {
    if (!msg) return '';
    try {
      return translate(`commun.${msg}` as any) || msg;
    } catch {
      return msg;
    }
  };

  const handlePhoneSubmit = async (phoneNumber: string) => {
    try {
      setLoading(true);

      const response = await verifyUserExistByPhone({
        phone_number: phoneNumber,
      });
      if (
        response?.success === true &&
        response?.message?.toLowerCase().includes('user exists')
      ) {
        showToast({
          type: 'error',
          title: translate('commun.already_used'),
        });
        return;
      }

      // ✅ Sinon, passer à l'étape suivante
      router.push(
        `/client-signup/phone-verification/code-verification?phoneNumber=${encodeURIComponent(phoneNumber)}`
      );
    } catch (error) {
      console.error('❌ Erreur API :', error);
      showToast({
        type: 'error',
        title: translate('commun.apiError'),
      });
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    try {
      router.back();
    } catch {
      router.push('/');
    }
  };

  const handleBackPress = (goBack: () => void) => {
    goBack();
  };

  const getResponsiveStyles = () => ({
    container: {
      paddingTop: Math.max(40, width * 0.12),
      paddingHorizontal: Math.max(16, width * 0.04),
    },
    wrapper: {
      width: '100%' as const,
      maxWidth: Math.min(400, width * 0.9),
    },
    header: {
      marginBottom: Math.max(32, width * 0.08),
    },
    title: {
      fontSize: Math.min(28, Math.max(22, width * 0.07)),
    },
    image: {
      marginBottom: Math.max(24, width * 0.06),
    },
    imageSize: {
      width: Math.min(250, width * 0.6),
      height: Math.min(250, width * 0.6),
    },
    button: {
      marginTop: Math.max(32, width * 0.08),
    },
  });

  return {
    loading,
    handlePhoneSubmit,
    goBack,
    getTranslatedError,
    handleBackPress,
    getResponsiveStyles,
  };
}
