import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

type CityItemProps = {
  item: any;
  itemWidth: number;
  margin: number;
  width: number;
  onPress: (id: number) => void;
};

export function CityItem({
  item,
  itemWidth,
  margin,
  width,
  onPress,
}: CityItemProps) {
  const getCityName = () => {
    if (typeof item.city === 'string') {
      return item.city;
    }
    if (typeof item.city === 'object' && item.city !== null) {
      return (
        item.city.fr ||
        item.city.en ||
        item.city.ar ||
        Object.values(item.city)[0] ||
        ''
      );
    }
    return '';
  };

  return (
    <TouchableOpacity
      className="rounded-xl bg-yellow-400"
      onPress={() => onPress(item.id)}
      style={{
        width: itemWidth,
        marginRight: margin,
        marginBottom: Math.max(16, width * 0.04),
        paddingVertical: Math.max(12, width * 0.03),
        paddingHorizontal: Math.max(8, width * 0.02),
      }}
      testID={`city-item-${item.id}`}
    >
      <Text
        className="text-center font-semibold text-white"
        style={{ fontSize: Math.min(18, Math.max(14, width * 0.045)) }}
        testID={`city-name-${item.id}`}
      >
        {getCityName()}
      </Text>
    </TouchableOpacity>
  );
}
