import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { useLocationQuestion } from '@/hooks/use-location-question';

import { LocationActions } from './location-actions';
import { LocationHeader } from './location-header';
import { MunicipalityPopup } from './municipality-popup';

const LocationQuestionScreen = () => {
  const router = useRouter();
  const { phoneNumber } = useLocalSearchParams();

  const {
    popupVisible,
    setPopupVisible,
    municipalities,
    selectedId,
    setSelectedId,
    slideAnim,
  } = useLocationQuestion();

  const handleNoPress = () => {
    router.push({
      pathname: '/client-signup/city/selected-city',
      params: { phoneNumber },
    });
  };

  const handleMunicipalitySelect = (municipalityId: number) => {
    setSelectedId(municipalityId);
    setPopupVisible(false);
    router.push({
      pathname: '/client-signup/signup-client',
      params: {
        phoneNumber: phoneNumber ?? '',
        city_id: '1',
        municipality_id: municipalityId.toString(),
        is_from_tunis: 'true',
      },
    });
  };

  return (
    <View className="flex-1 items-center justify-center bg-white px-4">
      <LocationHeader />
      <LocationActions
        onYes={() => setPopupVisible(true)}
        onNo={handleNoPress}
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

export default LocationQuestionScreen;
