import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { GetCar } from '@/api/common/get-car';
import { deleteCar } from '@/api/deletes/delete-car';

export function useSelectCar(
  formData: any,
  updateFormData: (data: any) => void,
  onContinue: (selectedCarId: number) => void
) {
  const [selectedCarId, setSelectedCarId] = useState<number | null>(
    formData.car || null
  );
  const [carData, setCarData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCars = async () => {
    try {
      const data = await GetCar();
      setCarData(data);
    } catch (err) {
      console.error('❌ Erreur chargement voitures :', err);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleSelectCar = (car: any) => {
    setSelectedCarId(car.id);
    updateFormData({ ...formData, car: car.id });
    onContinue(car.id);
  };

  const handleDeleteCar = (carId: number) => {
    Alert.alert(
      'Confirmation',
      'Voulez-vous vraiment supprimer cette voiture ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await deleteCar(carId); // Appel de l'API de suppression
              // Mise à jour immédiate de l'état carData pour retirer la voiture supprimée
              const updatedCarData = carData.filter((car) => car.id !== carId);
              setCarData(updatedCarData); // Mise à jour de l'état local
              // Si la voiture supprimée était sélectionnée, la déselectionner
              if (selectedCarId === carId) {
                setSelectedCarId(null);
              }
            } catch (err) {
              console.error('❌ Erreur suppression :', err);
              Alert.alert('Erreur', 'Impossible de supprimer cette voiture.');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return {
    carData,
    selectedCarId,
    loading,
    handleSelectCar,
    handleDeleteCar,
  };
}
