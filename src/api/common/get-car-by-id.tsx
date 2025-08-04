import { client } from '../common';
export interface Car {
  id: number;
  model: {
    name: string;
    brand: {
      name: string;
      icon: string;
    };
  };
  year: number;
  currentMileage: number;
  lastOilChangeDate: string;
  batteryInstallationDate: string;
  estimatedAnnualMileage: string;
}
export const GetCarById = async (carId: number): Promise<Car | null> => {
  try {
    const response = await client.get(`/api/car/car/${carId}/`);
    if (response.data?.data) {
      return response.data.data;
    } else {
      console.error('Voiture non trouvée ou réponse invalide:', response.data);
      return null;
    }
  } catch (error: any) {
    console.error('Erreur API GetCarById:', error);
    throw error?.response?.data || error;
  }
};
