import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { translate } from '@/lib/i18n/utils';

import { LocationMap } from './location-map';

interface StepLocationMapSectionProps {
  region: any;
  markerCoords: any;
  onMapPress: (event: any) => void;
  onGetCurrentLocation: () => void;
  onMarkerDragEnd?: (event: any) => void;
}

export const StepLocationMapSection: React.FC<StepLocationMapSectionProps> = ({
  region,
  markerCoords,
  onMapPress,
  onGetCurrentLocation,
  onMarkerDragEnd,
}) => {
  return (
    <View className="flex-1 px-4">
      <View className="mb-4 flex-row items-center justify-between py-3">
        <Text className="text-lg font-semibold text-gray-900">
          {translate('commun.interactiveMap')}
        </Text>
        <TouchableOpacity
          onPress={onGetCurrentLocation}
          className="flex-row items-center rounded-full bg-green-500 px-4 py-3"
        >
          <Ionicons name="navigate" size={16} color="white" />
          <Text className="ml-2 text-sm font-medium text-white">
            {translate('commun.myPosition')}
          </Text>
        </TouchableOpacity>
      </View>

      <View
        className="flex-1 overflow-hidden rounded-2xl border-2 border-red-300 bg-blue-100"
        style={{ minHeight: 400 }}
      >
        <LocationMap
          region={region}
          markerCoords={markerCoords}
          onMapPress={onMapPress}
          onGetCurrentLocation={onGetCurrentLocation}
          onMarkerDragEnd={onMarkerDragEnd}
        />
      </View>
    </View>
  );
};

StepLocationMapSection.displayName = 'StepLocationMapSection';
