import { useEffect } from 'react';

import { getLocation } from '@/api/common/location';
import type { City, Municipality } from '@/types/location';

import { useLocationActions } from './use-location-actions';
import { useLocationState } from './use-location-state';

export const useLocationForm = (
  onLocationSelect: (city: City, municipality: Municipality | null) => void
) => {
  const state = useLocationState();
  const actions = useLocationActions(state, onLocationSelect);

  useEffect(() => {
    getLocation()
      .then(state.setAllLocations)
      .catch(() => {});
  }, [state.setAllLocations]);

  return {
    ...state,
    ...actions,
  };
};
