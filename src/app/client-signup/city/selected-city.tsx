import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { FlatList, useWindowDimensions, View } from 'react-native';

import { useCityNavigation, useSelectCity } from '@/hooks/use-select-city';

import { CityItem } from './city-item';
import { CityScreenHeader } from './city-screen-header';
import { getItemDimensions } from './city-utils';
import { MunicipalityPopup } from './municipality-popup';

const SelectCityScreen = () => {
  const {
    cities,
    municipalities,
    popupVisible,
    selectedId,
    setSelectedId,
    selectedCityId,
    setPopupVisible,
    slideAnim,
    openPopup,
  } = useSelectCity();
  const router = useRouter();
  const { phoneNumber, userId } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const { handleBackPress } = useCityNavigation(phoneNumber);
  const { itemWidth, margin, numColumns } = getItemDimensions(width);

  const handleMunicipalitySelect = (municipalityId: number) => {
    setSelectedId(municipalityId);
    setPopupVisible(false);
    router.push({
      pathname: '/client-signup/signup-client',
      params: {
        phoneNumber: phoneNumber ?? '',
        userId: userId ?? '',
        city_id: selectedCityId?.toString() ?? '',
        municipality_id: municipalityId.toString(),
        is_from_tunis: 'false',
      },
    });
  };

  return (
    <View className="flex-1 bg-white px-4" testID="city-selection-screen">
      <CityScreenHeader onBackPress={handleBackPress} width={width} />

      <FlatList
        data={cities}
        style={{ marginTop: Math.max(20, width * 0.05) }}
        renderItem={({ item }) => (
          <CityItem
            item={item}
            itemWidth={itemWidth}
            margin={margin}
            width={width}
            onPress={openPopup}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        columnWrapperStyle={
          numColumns > 1 ? { justifyContent: 'space-between' } : undefined
        }
        contentContainerStyle={{ paddingBottom: 20 }}
        testID="cities-list"
      />

      <MunicipalityPopup
        visible={popupVisible}
        municipalities={municipalities}
        slideAnim={slideAnim}
        selectedId={selectedId}
        onClose={() => setPopupVisible(false)}
        onSelect={handleMunicipalitySelect}
      />
    </View>
  );
};

export default SelectCityScreen;
