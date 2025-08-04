// hooks/useCarHomeContent.ts
import { useRouter } from 'expo-router';

import { type Car } from '@/api/common/get-car-by-id';

export function useCarHomeContent(carData: Car) {
  const router = useRouter();

  const handleEditPress = () => {
    router.push({
      pathname: '/car/car-select/home-car/update-car',
      params: {
        carId: carData.id.toString(),
        carData: JSON.stringify(carData),
      },
    });
  };

  return {
    handleEditPress,
  };
}
