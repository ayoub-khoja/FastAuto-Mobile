import type { City, Municipality } from '@/types/location';

import { useLocationGeolocation } from './use-location-geolocation';
import { useLocationMap } from './use-location-map';
import { useLocationSearch } from './use-location-search';
import type { useLocationState } from './use-location-state';

export const useLocationActions = (
  state: ReturnType<typeof useLocationState>,
  onLocationSelect: (city: City, municipality: Municipality | null) => void
) => {
  const searchActions = useLocationSearch(state, onLocationSelect);
  const geolocationActions = useLocationGeolocation(state);
  const mapActions = useLocationMap(state, onLocationSelect);

  return {
    ...searchActions,
    ...geolocationActions,
    ...mapActions,
    setAddress: state.setAddress,
    setMarkerCoords: state.setMarkerCoords,
    setRegion: state.setRegion,
  };
};
