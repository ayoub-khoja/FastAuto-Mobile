/* eslint-disable unicorn/filename-case */
// eslint-disable-next-line unicorn/filename-case
import { useEffect } from 'react';

import type { Location } from '@/types/work-location';

import {
  addLocation,
  deleteLocation,
  initLocalisationData,
  togglePrimary,
  updateLocation,
} from './localisation-service';
import { useLocalisationState } from './use-localisation-state';

export const useLocalisation = () => {
  const state = useLocalisationState();

  useEffect(() => {
    initLocalisationData(
      state.setUserId,
      state.setLocations,
      state.setCities,
      state.setFilteredCities,
      state.setIsLoading,
      state.setError
    );
  }, [
    state.setCities,
    state.setError,
    state.setFilteredCities,
    state.setIsLoading,
    state.setLocations,
    state.setUserId,
  ]);

  const resetForm = () => {
    state.setSelectedCity(null);
    state.setSearchCity('');
    state.setNewPhoneNumber('');
    state.setNewIsPrimary(false);
    state.setLocationToEdit(null);
  };

  const handleSearchCity = (text: string) => {
    state.setSearchCity(text);
    state.setFilteredCities(
      state.cities.filter((c) =>
        `${c.city}, ${c.country}`.toLowerCase().includes(text.toLowerCase())
      )
    );
  };

  const handleCitySelect = (city: string, country: string) => {
    const c = state.cities.find(
      (x) => x.city === city && x.country === country
    );
    if (c) {
      state.setSelectedCity(c);
      state.setSearchCity(`${c.city}, ${c.country}`);
      state.setFilteredCities([]);
    }
  };

  const handleAddLocation = () => addLocation(state, resetForm);
  const handleUpdateLocation = () => updateLocation(state, resetForm);
  const handleDeleteLocation = (id: number) => deleteLocation(id, state);
  const handleTogglePrimary = (id: number, isPrimary: boolean) =>
    togglePrimary(id, isPrimary, state);

  const openEditModal = (loc: Location) => {
    state.setLocationToEdit(loc);
    state.setNewPhoneNumber(loc.companyPhoneNumber || '');
    state.setNewIsPrimary(loc.isPrimary ?? false);
    state.setSelectedCity(loc.companyAddress);
    state.setSearchCity('');
    state.setFilteredCities(state.cities);
    state.setShowEditModal(true);
  };

  return {
    ...state,
    resetForm,
    handleSearchCity,
    handleCitySelect,
    handleAddLocation,
    handleUpdateLocation,
    openEditModal,
    handleTogglePrimary,
    handleDeleteLocation,
  };
};
