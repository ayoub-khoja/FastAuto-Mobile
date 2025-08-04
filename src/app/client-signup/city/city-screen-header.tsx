import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { Return } from '@/components/ui/icons/return';
import { translate } from '@/lib';

type CityScreenHeaderProps = {
  onBackPress: () => void;
  width: number;
};

export function CityScreenHeader({
  onBackPress,
  width,
}: CityScreenHeaderProps) {
  const responsiveFontSize = Math.min(24, Math.max(18, width * 0.06));
  const responsivePaddingTop = Math.max(14, width * 0.04);

  return (
    <View
      className="relative pb-6 pt-8"
      style={{ paddingTop: responsivePaddingTop }}
    >
      <TouchableOpacity
        onPress={onBackPress}
        className="absolute left-10 z-10"
        style={{ top: responsivePaddingTop + 16 }}
      >
        <Return width={20} height={20} color="#22262B" />
      </TouchableOpacity>

      <View className="mt-4 items-center">
        <Text
          className="px-10 text-center font-bold text-gray-800"
          style={{ fontSize: responsiveFontSize }}
        >
          {translate('clientSignup.chooseCity')}
        </Text>
      </View>
    </View>
  );
}
