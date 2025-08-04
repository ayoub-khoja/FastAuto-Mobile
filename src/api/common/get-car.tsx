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

export const GetCar = async (): Promise<Car[]> => {
  const API_URL = `/api/car/car/client-cars/`;
  try {
    const response = await client.get(API_URL);
    if (response.data.data && Array.isArray(response.data.data)) {
      return response.data.data;
    } else {
      return [];
    }
  } catch (error: any) {
    console.error('Erreur API:', error);
    throw error?.response?.data || error;
  }
};
