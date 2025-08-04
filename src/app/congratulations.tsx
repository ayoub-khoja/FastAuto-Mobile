import React from 'react';
import { Image, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { translate } from '@/lib';

export default function AccountValidationScreen() {
  return (
    <SafeAreaView
      className="flex-1 items-center justify-center bg-white px-4"
      testID="congratulations-screen"
    >
      <Image
        source={require('../../assets/congra.png')}
        className="mb-6 size-64"
        resizeMode="contain"
      />
      <Text className="text-center text-xl font-semibold text-gray-800">
        {translate('professionnalCreateAccount.successmessage')}
      </Text>
    </SafeAreaView>
  );
}
