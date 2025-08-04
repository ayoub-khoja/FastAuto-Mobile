import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

import { translate } from '@/lib';

interface StepLocationSelectionProps {
  selectedCityData: any;
}

export const StepLocationSelection: React.FC<StepLocationSelectionProps> = ({
  selectedCityData,
}) => {
  if (!selectedCityData || selectedCityData.id === 0) {
    return null;
  }

  return (
    <View className="mx-4 mb-4 rounded-lg border border-green-200 bg-green-50 p-3">
      <View className="flex-row items-center">
        <Ionicons name="checkmark-circle" size={20} color="#16a34a" />
        <Text className="ml-2 text-sm font-medium text-green-800">
          {translate('commun.citySelected')}{' '}
          {typeof selectedCityData.city === 'string'
            ? selectedCityData.city
            : 'Ville'}
        </Text>
      </View>
    </View>
  );
};
