import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

import { translate } from '@/lib';

interface Props {
  onYes: () => void;
  onNo: () => void;
}

export const LocationActions = ({ onYes, onNo }: Props) => (
  <>
    <Image
      source={require('@/../assets/location-icon.png')}
      style={{ width: '50%', height: '50%', marginBottom: 20 }}
      resizeMode="contain"
    />
    <Text className="mb-10 text-center text-2xl font-bold">
      {translate('login.location.title')}
    </Text>
    <View
      testID="location-actions-container"
      className="w-full max-w-lg flex-col space-y-4"
    >
      <TouchableOpacity
        testID="location-actions-yes-button"
        className="mb-8 w-full rounded-xl bg-yellow-400 p-4"
        onPress={onYes}
      >
        <Text className="text-center font-semibold text-white">
          {translate('login.location.yes')}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        testID="location-actions-no-button"
        className="w-full rounded-xl bg-gray-400 p-4"
        onPress={onNo}
      >
        <Text className="text-center font-semibold text-white">
          {translate('login.location.no')}
        </Text>
      </TouchableOpacity>
    </View>
  </>
);
