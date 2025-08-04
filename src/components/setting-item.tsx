import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SettingItem = ({
  onPress,
  Icon,
  title,
  subtitle,
}: {
  onPress: () => void;
  Icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <TouchableOpacity
    onPress={onPress}
    className="flex-row justify-between items-center py-3 border-b border-gray-200"
  >
    <View className="flex-1">
      <View className="flex-row items-center">
        {Icon}
        <Text className="ml-3 text-base text-black">{title}</Text>
      </View>
      <Text className="ml-10 text-sm text-gray-400">{subtitle}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="gray" />
  </TouchableOpacity>
);

export default SettingItem;