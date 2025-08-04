import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';

import { getCities } from '@/api/gets/get-all-cities';
import { type City } from '@/types/location';

export const useLocationQuestion = () => {
  const [popupVisible, setPopupVisible] = useState(false);
  const [municipalities, setMunicipalities] = useState<City['municipalities']>(
    []
  );
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [slideAnim] = useState(new Animated.Value(300));

  useEffect(() => {
    if (popupVisible) {
      const fetchMunicipalities = async () => {
        try {
          const citiesData = await getCities();
          const city = citiesData.find((city) => city.id === 1); // Tunis
          if (city) setMunicipalities(city.municipalities);
        } catch (error) {
          console.error(
            'Erreur lors de la récupération des municipalités:',
            error
          );
        }
      };
      fetchMunicipalities();

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
    }
  }, [popupVisible]);

  return {
    popupVisible,
    setPopupVisible,
    municipalities,
    selectedId,
    setSelectedId,
    slideAnim,
  };
};
