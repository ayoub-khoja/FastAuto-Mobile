import * as Location from 'expo-location';

import type { City, Municipality } from '@/types/location';

import type { useLocationState } from './use-location-state';

export const useLocationMap = (
  state: ReturnType<typeof useLocationState>,
  onLocationSelect: (city: City, municipality: Municipality | null) => void
) => {
  const { setRegion, setMarkerCoords, setAddress } = state;

  const handleMapPress = (event: any) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setMarkerCoords({ latitude, longitude });
    setRegion({
      latitude,
      longitude,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02,
    });
  };

  const handleMarkerDragEnd = async (event: any) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setMarkerCoords({ latitude, longitude });
    setRegion({
      latitude,
      longitude,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02,
    });

    try {
      const geocode = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (geocode.length > 0) {
        const loc = geocode[0];
        const fullAddress = [
          loc.name,
          loc.street,
          loc.city,
          loc.region,
          loc.country,
        ]
          .filter(Boolean)
          .join(', ');
        setAddress(fullAddress);
      } else {
        setAddress(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
      }
    } catch {
      setAddress(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
    }
  };

  const handleContinue = () => {
    if (state.markerCoords) {
      const city: City = {
        id: 1,
        city:
          state.address ||
          `${state.markerCoords.latitude.toFixed(4)}, ${state.markerCoords.longitude.toFixed(4)}`,
        country: 'Tunisie',
        latitude: state.markerCoords.latitude,
        longitude: state.markerCoords.longitude,
        municipalities: [],
      };
      onLocationSelect(city, null);
    }
  };

  return {
    handleMapPress,
    handleMarkerDragEnd,
    handleContinue,
  };
};
