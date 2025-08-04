import * as Location from 'expo-location';
import { Alert } from 'react-native';

import { showToast } from '@/lib/use-toast';

import type { useLocationState } from './use-location-state';

export const useLocationGeolocation = (
  state: ReturnType<typeof useLocationState>
) => {
  const { setRegion, setMarkerCoords, setAddress } = state;

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.BestForNavigation,
        });
        const { latitude, longitude } = location.coords;
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
        setMarkerCoords({ latitude, longitude });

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
          }
        } catch {
          setAddress(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
        }
      } else {
        Alert.alert(
          'Permission refusée',
          'Permission de localisation nécessaire'
        );
      }
    } catch (error) {
      showToast({
        type: 'error',
        title: 'Erreur de localisation',
      });
    }
  };

  return {
    getCurrentLocation,
  };
};
