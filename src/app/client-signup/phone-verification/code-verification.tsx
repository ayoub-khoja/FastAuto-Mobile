import { useLocalSearchParams, useNavigation } from 'expo-router';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  LogBox,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useWindowDimensions,
  View,
} from 'react-native';

import { Button, CodeInput } from '@/components/ui';
import { Return } from '@/components/ui/icons/return';
import { useCodeInput } from '@/hooks/use-code-input';
import { translate } from '@/lib';

import { handleCodeVerification } from './code-verification-submit';

LogBox.ignoreLogs(['AxiosError', 'Request failed with status code']);

const MainContent = ({
  navigation,
  width,
  formattedPhone,
  code,
  inputRefs,
  handleChange,
  keyboardHeight,
}: any) => (
  <ScrollView
    keyboardShouldPersistTaps="handled"
    contentContainerStyle={{
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingHorizontal: Math.max(16, width * 0.04),
      paddingTop: Math.max(40, width * 0.12),
      paddingBottom: keyboardHeight > 0 ? keyboardHeight + 100 : 100,
    }}
    showsVerticalScrollIndicator={false}
  >
    <View
      style={{
        marginTop: Math.max(32, width * 0.08),
        width: '100%',
        maxWidth: Math.min(448, width * 0.9),
      }}
      className="items-center"
    >
      <TouchableOpacity
        onPress={() => {
          if (navigation.canGoBack && navigation.canGoBack()) {
            navigation.goBack();
          }
        }}
        style={{ position: 'absolute', left: 0, top: 0, zIndex: 10 }}
        testID="code-verification-back-button"
      >
        <Return width={20} height={20} color="#22262B" />
      </TouchableOpacity>

      <Image
        source={require('../../../../assets/verif.png')}
        style={{
          width: Math.min(150, width * 0.4),
          height: Math.min(150, width * 0.4),
          marginBottom: Math.max(24, width * 0.06),
        }}
        resizeMode="contain"
        testID="code-verification-image"
      />

      <Text
        className="text-center font-bold text-black"
        style={{
          fontSize: Math.min(36, Math.max(24, width * 0.09)),
          marginBottom: Math.max(8, width * 0.02),
        }}
        testID="code-verification-title"
      >
        {translate('commun.title')}
      </Text>

      <Text
        className="text-gray text-center"
        style={{
          fontSize: Math.min(20, Math.max(16, width * 0.05)),
          marginBottom: Math.max(32, width * 0.08),
        }}
        testID="code-verification-subtitle"
      >
        {translate('commun.subtitle', { phoneNumber: formattedPhone })}
      </Text>

      <CodeInput
        code={code}
        inputRefs={inputRefs}
        handleChange={handleChange}
        testID="code-input"
        length={4}
        autoFocus={false}
      />

      <TouchableOpacity
        className="mb-4"
        onPress={() => {}}
        testID="code-verification-resend-button"
      >
        <Text className="text-center font-semibold text-primary">
          {translate('commun.resendCode')}
        </Text>
      </TouchableOpacity>
    </View>
  </ScrollView>
);

const FloatingButton = ({
  code,
  phoneNumber,
  isSubmitting,
  setIsSubmitting,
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
    <Button
      label={translate('commun.buttonDefault')}
      size="xl"
      variant="yellow"
      className="py-4"
      onPress={() =>
        handleCodeVerification({ code, phoneNumber, setIsSubmitting })
      }
      disabled={isSubmitting}
      testID="code-verification-verify-button"
    />
  </SafeAreaView>
);

const CodeInputScreen = () => {
  const { code, inputRefs, isSubmitting, setIsSubmitting, handleChange } =
    useCodeInput();
  const { phoneNumber } = useLocalSearchParams<{ phoneNumber: string }>();
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const formattedPhone = useMemo(() => {
    if (!phoneNumber) return '';

    const formatPhoneNumber = (phone: string) => {
      const cleaned = phone.replace(/\D/g, '');

      if (cleaned.startsWith('216')) {
        const number = cleaned.substring(3);
        if (number.length === 8) {
          return `+216 ${number.substring(0, 2)} ${number.substring(2, 5)} ${number.substring(5)}`;
        }
      }

      if (cleaned.length >= 10) {
        const countryCode = cleaned.substring(0, cleaned.length - 9);
        const number = cleaned.substring(cleaned.length - 9);
        return `+${countryCode} ${number.substring(0, 3)} ${number.substring(3, 6)} ${number.substring(6)}`;
      }

      return phoneNumber;
    };

    try {
      const parsed = parsePhoneNumberFromString(phoneNumber);
      if (parsed) {
        return formatPhoneNumber(parsed.number);
      }
      return formatPhoneNumber(phoneNumber);
    } catch {
      return formatPhoneNumber(phoneNumber);
    }
  }, [phoneNumber]);

  // Réinitialiser keyboardHeight au montage du composant
  useEffect(() => {
    setKeyboardHeight(0);
    // Fermer le clavier au montage du composant
    Keyboard.dismiss();
  }, []);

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
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1">
          <MainContent
            navigation={navigation}
            width={width}
            formattedPhone={formattedPhone}
            code={code}
            inputRefs={inputRefs}
            handleChange={handleChange}
            keyboardHeight={keyboardHeight}
          />

          <FloatingButton
            code={code}
            phoneNumber={phoneNumber}
            isSubmitting={isSubmitting}
            setIsSubmitting={setIsSubmitting}
            buttonPosition={buttonPosition}
          />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default CodeInputScreen;
