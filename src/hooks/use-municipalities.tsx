import { useEffect, useState } from 'react';

import { getCities } from '@/api/gets/get-all-cities'; // Utilisation de l'API existante
import { type City } from '@/types/location';

export const useMunicipalities = (city_id: number) => {
  const [municipalities, setMunicipalities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMunicipalities = async () => {
      try {
        // Récupérer toutes les villes, y compris leurs municipalités
        const cities: City[] = await getCities();

        // Trouver la ville avec l'id correspondant
        const selectedCity = cities.find((city) => city.id === city_id);

        if (selectedCity) {
          // Si la ville existe, récupérer ses municipalités
          setMunicipalities(selectedCity.municipalities);
        } else {
          setError('Ville non trouvée.');
        }
      } catch (err) {
        setError('Erreur lors du chargement des municipalités.');
      } finally {
        setLoading(false);
      }
    };

    fetchMunicipalities();
  }, [city_id]);

  return { municipalities, loading, error };
};
