import { useEffect, useState } from 'react';

import { getCities } from '@/api/gets/get-all-cities';
import { type City } from '@/types/location';

export const useCities = () => {
  const [search, setSearch] = useState('');
  const [allCities, setAllCities] = useState<City[]>([]);
  const [filteredCities, setFilteredCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const cities = await getCities();
        setAllCities(cities);
        setFilteredCities(cities);
      } catch (err) {
        setError('Erreur lors du chargement des villes.');
      } finally {
        setLoading(false);
      }
    };

    fetchCities();
  }, []);

  const handleSearch = (text: string) => {
    setSearch(text);
    if (!text) {
      setFilteredCities(allCities);
    } else {
      const filtered = allCities.filter(
        (city) =>
          city.city.toLowerCase().includes(text.toLowerCase()) ||
          city.country.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredCities(filtered);
    }
  };

  return {
    search,
    filteredCities,
    loading,
    error,
    handleSearch,
  };
};
