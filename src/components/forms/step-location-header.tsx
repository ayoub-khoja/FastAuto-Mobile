import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

import { translate } from '@/lib';

export const StepLocationHeader: React.FC = () => {
  return (
    <View className="items-center px-4 pb-2 pt-6">
      <View className="mb-2 size-12 items-center justify-center rounded-full bg-yellow-500">
        <Ionicons name="location" size={20} color="white" />
      </View>
      <Text className="text-center text-xl font-bold text-gray-900">
        {translate('commun.locationTitle')}
      </Text>
      <Text className="mt-2 text-center text-sm text-gray-600">
        {translate('commun.locationSubtitle')}
      </Text>
    </View>
  );
};

StepLocationHeader.displayName = 'StepLocationHeader';
