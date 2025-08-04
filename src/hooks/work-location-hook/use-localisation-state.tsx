import { useState } from 'react';

import type { City, Location } from '@/types/work-location';

export const useLocalisationState = () => {
  const [userId, setUserId] = useState<number | null>(null);
  const [locations, setLocations] = useState<Location[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [filteredCities, setFilteredCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [searchCity, setSearchCity] = useState('');
  const [newPhoneNumber, setNewPhoneNumber] = useState('');
  const [newIsPrimary, setNewIsPrimary] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [locationToEdit, setLocationToEdit] = useState<Location | null>(null);

  return {
    userId,
    locations,
    cities,
    filteredCities,
    selectedCity,
    searchCity,
    newPhoneNumber,
    newIsPrimary,
    isLoading,
    error,
    showAddModal,
    showEditModal,
    locationToEdit,
    setUserId,
    setLocations,
    setCities,
    setFilteredCities,
    setSelectedCity,
    setSearchCity,
    setNewPhoneNumber,
    setNewIsPrimary,
    setIsLoading,
    setError,
    setShowAddModal,
    setShowEditModal,
    setLocationToEdit,
  };
};
