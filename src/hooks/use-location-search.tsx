import type { City, Municipality } from '@/types/location';

import { searchLocations } from '../components/forms/location-utils';
import type { useLocationState } from './use-location-state';

export const useLocationSearch = (
  state: ReturnType<typeof useLocationState>,
  _onLocationSelect: (city: City, municipality: Municipality | null) => void
) => {
  const {
    setRegion,
    setMarkerCoords,
    setAddress,
    setSearchResults,
    setShowResults,
    allLocations,
  } = state;

  const handleSearchInput = async (text: string) => {
    setAddress(text);
    if (text.length >= 1) {
      try {
        const results = await searchLocations(allLocations, text);
        setSearchResults(results);
        setShowResults(true);
      } catch (error) {
        setSearchResults([]);
        setShowResults(false);
      }
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  };

  const selectSearchResult = (result: any) => {
    let fullName =
      typeof result.fullName === 'string'
        ? result.fullName
        : JSON.stringify(result.fullName);

    fullName = fullName.replace(/, \[object Object\]/g, '').trim();
    fullName = fullName.replace(/\[object Object\]/g, '').trim();

    setAddress(fullName);
    setMarkerCoords({ latitude: result.latitude, longitude: result.longitude });
    setRegion({
      latitude: result.latitude,
      longitude: result.longitude,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02,
    });
    setShowResults(false);
    setSearchResults([]);
  };

  const clearSearch = () => {
    setAddress('');
    setSearchResults([]);
    setShowResults(false);
  };

  return {
    handleSearchInput,
    selectSearchResult,
    clearSearch,
  };
};
