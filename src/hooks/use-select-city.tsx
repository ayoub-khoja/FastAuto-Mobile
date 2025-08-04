import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';

import { getCities } from '@/api/gets/get-all-cities';
import { type City } from '@/types/location';

export function useSelectCity() {
  const [cities, setCities] = useState<City[]>([]);
  const [municipalities, setMunicipalities] = useState<City['municipalities']>(
    []
  );
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedCityId, setSelectedCityId] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [slideAnim] = useState(new Animated.Value(300));

  useEffect(() => {
    getCities().then(setCities).catch(console.error);
  }, []);

  const openPopup = (cityId: number) => {
    const city = cities.find((c) => c.id === cityId);
    if (!city) return;
    setSelectedCityId(cityId);
    setMunicipalities(city.municipalities);
    setPopupVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  return {
    cities,
    municipalities,
    popupVisible,
    selectedId,
    setSelectedId,
    selectedCityId,
    setPopupVisible,
    slideAnim,
    openPopup,
  };
}

export function useCityNavigation(phoneNumber: string | string[] | undefined) {
  const router = useRouter();

  const handleBackPress = () => {
    try {
      router.push({
        pathname: '/client-signup/city/choose-city',
        params: { phoneNumber: phoneNumber ?? '' },
      });
    } catch (error) {
      router.back();
    }
  };

  return { handleBackPress };
}
