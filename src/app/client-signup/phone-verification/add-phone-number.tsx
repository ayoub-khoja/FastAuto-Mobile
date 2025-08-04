import React, { useEffect, useState } from 'react';
import { type Control, Controller } from 'react-hook-form';
import {
  Image,
  Keyboard,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { Button } from '@/components/ui';
import { Return } from '@/components/ui/icons/return';
import PhoneNumberInput from '@/components/ui/input.phone';
import { useAddPhoneNumber } from '@/hooks/use-add-phone-number';
import { translate } from '@/lib';

interface AddPhoneNumberFormProps {
  control: Control<any>;
  loading: boolean;
  onSubmit: () => void;
  goBack: () => void;
}

const MainContent = ({
  control,
  goBack,
  getTranslatedError,
  handleBackPress,
  styles,
  keyboardHeight,
}: any) => (
  <ScrollView
    keyboardShouldPersistTaps="handled"
    contentContainerStyle={{
      flexGrow: 1,
      alignItems: 'center',
      ...styles.container,
      paddingBottom: keyboardHeight > 0 ? keyboardHeight + 100 : 100,
    }}
    showsVerticalScrollIndicator={false}
  >
    <View style={styles.wrapper}>
      <View style={styles.header} className="flex-row items-center">
        <TouchableOpacity
          onPress={() => handleBackPress(goBack)}
          style={{ position: 'absolute', left: -6, top: 6, zIndex: 10 }}
          testID="phone-number-back-button"
        >
          <Return width={20} height={20} color="#22262B" />
        </TouchableOpacity>
        <Text
          className="flex-1 text-center font-bold text-black"
          style={{ ...styles.title, marginLeft: 40 }}
          testID="phone-number-title"
        >
          {translate('login.trust_message')}
        </Text>
      </View>

      <View style={styles.image} className="items-center">
        <Image
          source={require('@/../assets/phonenumber.png')}
          style={styles.imageSize}
          resizeMode="contain"
          testID="phone-number-image"
        />
      </View>

      <View className="mb-6">
        <Controller
          control={control}
          name="phoneNumber"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <View>
              <PhoneNumberInput
                value={value}
                onChange={onChange}
                error={!!error}
                testID="phone-number-input"
              />
              {error?.message && (
                <Text className="mt-1 text-sm text-red-500">
                  {getTranslatedError(error.message)}
                </Text>
              )}
            </View>
          )}
        />
      </View>
    </View>
  </ScrollView>
);

const FloatingButton = ({ loading, onSubmit, buttonPosition }: any) => (
  <SafeAreaView
    className="bg-white px-4 pb-4"
    style={{ position: 'absolute', bottom: buttonPosition, left: 0, right: 0 }}
  >
    <Button
      label={
        loading
          ? translate('commun.loading')
          : translate('commun.buttonDefault')
      }
      variant="yellow"
      size="xl"
      className="py-4"
      onPress={onSubmit}
      disabled={loading}
      testID="phone-number-continue-button"
    />
  </SafeAreaView>
);

const AddPhoneNumberForm: React.FC<AddPhoneNumberFormProps> = ({
  control,
  loading,
  onSubmit,
  goBack,
}) => {
  const { getTranslatedError, handleBackPress, getResponsiveStyles } =
    useAddPhoneNumber();
  const styles = getResponsiveStyles();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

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
    <View className="flex-1">
      <MainContent
        control={control}
        goBack={goBack}
        getTranslatedError={getTranslatedError}
        handleBackPress={handleBackPress}
        styles={styles}
        keyboardHeight={keyboardHeight}
      />
      <FloatingButton
        loading={loading}
        onSubmit={onSubmit}
        buttonPosition={buttonPosition}
      />
    </View>
  );
};

export default AddPhoneNumberForm;
