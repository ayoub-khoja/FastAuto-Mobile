import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { Return } from '@/components/ui/icons/return';
import { translate } from '@/lib';

type PasswordHeaderProps = {
  onBackPress: () => void;
  width: number;
};

export function PasswordHeader({ onBackPress, width }: PasswordHeaderProps) {
  return (
    <View
      className="relative flex-row items-center"
      style={{ marginBottom: Math.max(24, width * 0.06) }}
    >
      <TouchableOpacity
        onPress={onBackPress}
        className="absolute left-0 z-10"
        style={{ padding: 8 }}
      >
        <Return width={20} height={20} color="#22262B" />
      </TouchableOpacity>
      <Text
        className="flex-1 text-center font-bold text-black"
        style={{ fontSize: Math.min(24, Math.max(20, width * 0.06)) }}
      >
        {translate('commun.passwordTitle')}
      </Text>
    </View>
  );
}
