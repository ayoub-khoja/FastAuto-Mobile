/* eslint-disable max-params */
import AsyncStorage from '@react-native-async-storage/async-storage';

import { deleteWorkLocation } from '@/api/deletes/delete-work-location';
import { getCities } from '@/api/gets/get-all-cities';
import { getWorkLocations } from '@/api/gets/get-work-locations';
import { addWorkLocation } from '@/api/posts/add-work-location';
import { updateWorkLocation } from '@/api/puts/update-work-location';
import type { City, Location } from '@/types/work-location';

type State = {
  userId: number | null;
  selectedCity: City | null;
  newPhoneNumber: string;
  newIsPrimary: boolean;
  setLocations: (val: Location[]) => void;
  setCities: (val: City[]) => void;
  setFilteredCities: (val: City[]) => void;
  setIsLoading: (val: boolean) => void;
  setError: (val: string | null) => void;
  setShowAddModal: (val: boolean) => void;
  setShowEditModal: (val: boolean) => void;
  locationToEdit: Location | null;
};

export const initLocalisationData = async (
  setUserId: (id: number) => void,
  setLocations: (val: Location[]) => void,
  setCities: (val: City[]) => void,
  setFilteredCities: (val: City[]) => void,
  setIsLoading: (val: boolean) => void,
  setError: (val: string | null) => void
) => {
  const id = await AsyncStorage.getItem('userId');
  if (id) setUserId(Number(id));
  await loadAll(
    setLocations,
    setCities,
    setFilteredCities,
    setIsLoading,
    setError
  );
};

export const loadAll = async (
  setLocations: (val: Location[]) => void,
  setCities: (val: City[]) => void,
  setFilteredCities: (val: City[]) => void,
  setIsLoading: (val: boolean) => void,
  setError: (val: string | null) => void
) => {
  setIsLoading(true);
  try {
    const [locsRaw, cities] = await Promise.all([
      getWorkLocations(),
      getCities(),
    ]);
    const formatted: Location[] = locsRaw.map((loc: any) => ({
      id: loc.id,
      companyPhoneNumber: loc.companyPhoneNumber,
      isPrimary: loc.isPrimary,
      companyAddress: {
        id: loc.companyAddress.id,
        city: loc.companyAddress.city,
        country: loc.companyAddress.country,
      },
    }));
    setLocations(formatted);
    setCities(cities);
    setFilteredCities(cities);
  } catch {
    setError('Erreur chargement données.');
  } finally {
    setIsLoading(false);
  }
};

export const addLocation = async (state: State, resetForm: () => void) => {
  const { selectedCity, userId, newPhoneNumber, newIsPrimary } = state;
  if (!selectedCity || !userId)
    return state.setError('Ville ou utilisateur manquant.');
  try {
    await addWorkLocation({
      company_address_id: selectedCity.id,
      company_phone_number: newPhoneNumber,
      is_primary: newIsPrimary,
      professional_user: { id: userId },
    });
    await loadAll(
      state.setLocations,
      state.setCities,
      state.setFilteredCities,
      state.setIsLoading,
      state.setError
    );
    resetForm();
    state.setShowAddModal(false);
  } catch {
    state.setError("Erreur lors de l'ajout.");
  }
};

export const updateLocation = async (state: State, resetForm: () => void) => {
  const { locationToEdit, selectedCity, newPhoneNumber, newIsPrimary } = state;
  if (!locationToEdit || !selectedCity)
    return state.setError('Erreur de mise à jour.');

  const updated = {
    company_phone_number: newPhoneNumber,
    is_primary: newIsPrimary,
    ...(selectedCity.id !== locationToEdit.companyAddress?.id && {
      company_address_id: selectedCity.id,
    }),
  };

  try {
    await updateWorkLocation(locationToEdit.id, updated);
    await loadAll(
      state.setLocations,
      state.setCities,
      state.setFilteredCities,
      state.setIsLoading,
      state.setError
    );
    resetForm();
    state.setShowEditModal(false);
  } catch {
    state.setError('Erreur mise à jour localisation.');
  }
};

export const deleteLocation = async (id: number, state: State) => {
  try {
    await deleteWorkLocation(id);
    await loadAll(
      state.setLocations,
      state.setCities,
      state.setFilteredCities,
      state.setIsLoading,
      state.setError
    );
  } catch {
    state.setError('Erreur suppression localisation.');
  }
};

export const togglePrimary = async (
  id: number,
  isPrimary: boolean,
  state: State
) => {
  try {
    await updateWorkLocation(id, { is_primary: !isPrimary });
    await loadAll(
      state.setLocations,
      state.setCities,
      state.setFilteredCities,
      state.setIsLoading,
      state.setError
    );
  } catch {
    state.setError('Erreur mise à jour du statut principal.');
  }
};
