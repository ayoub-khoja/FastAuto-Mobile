import React, { useEffect } from 'react';
import { View } from 'react-native';

import StepButtons from '@/components/stepper/step-buttons';
import { useStepper } from '@/components/stepper/use-form-stepper-provider';
import { useLocationForm } from '@/hooks/use-location-form';
import { translate } from '@/lib';
import { showToast } from '@/lib/use-toast';
import type { City, Municipality } from '@/types/location';

import { LocationSearch } from './location-search';
import { StepLocationHeader } from './step-location-header';
import { StepLocationMapSection } from './step-location-map-section';

interface StepLocationFormProps {
  onLocationSelect: (city: City, municipality: Municipality | null) => void;
  selectedCity?: City | null;
  selectedMunicipality?: Municipality | null;
}

const StepLocationForm: React.FC<StepLocationFormProps> = ({
  onLocationSelect,
  selectedCity,
}) => {
  const { goBack, goNext } = useStepper();
  const {
    region,
    markerCoords,
    address,
    searchResults,
    showResults,
    handleSearchInput,
    selectSearchResult,
    getCurrentLocation,
    handleMapPress,
    handleMarkerDragEnd,
    handleContinue,
    clearSearch,
    setAddress,
    setMarkerCoords,
    setRegion,
  } = useLocationForm(onLocationSelect);

  useEffect(() => {
    if (selectedCity) {
      setAddress(selectedCity.city);
      if (selectedCity.latitude && selectedCity.longitude) {
        setMarkerCoords({
          latitude: selectedCity.latitude,
          longitude: selectedCity.longitude,
        });
        setRegion({
          latitude: selectedCity.latitude,
          longitude: selectedCity.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        });
      }
    }
  }, [selectedCity, setAddress, setMarkerCoords, setRegion]);

  const handleNextPress = () => {
    if (!markerCoords) {
      showToast({
        type: 'error',
        title: translate('commun.selectLocation'),
      });
      return;
    }
    handleContinue();
    goNext();
  };

  return (
    <View className="flex-1 justify-between bg-white">
      <View className="flex-1">
        <StepLocationHeader />

        <View className="px-4 pb-4">
          <LocationSearch
            address={address}
            searchResults={searchResults}
            showResults={showResults}
            onSearchInput={handleSearchInput}
            onSelectResult={selectSearchResult}
            onClear={clearSearch}
          />
        </View>

        <StepLocationMapSection
          region={region}
          markerCoords={markerCoords}
          onMapPress={handleMapPress}
          onGetCurrentLocation={getCurrentLocation}
          onMarkerDragEnd={handleMarkerDragEnd}
        />
      </View>

      <View className="mt-1 px-6 pb-8">
        <StepButtons onNext={handleNextPress} onBack={goBack} />
      </View>
    </View>
  );
};

StepLocationForm.displayName = 'StepLocationForm';

export default StepLocationForm;
