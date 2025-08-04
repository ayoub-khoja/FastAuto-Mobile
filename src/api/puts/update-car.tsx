import { client } from '../common';

export type UpdateCarPayload = {
  brand: number;
  model: number; // ✅ ID du modèle
  year: number;
  currentMileage: number;
  lastOilChangeDate: string;
  batteryInstallationDate: string;
  estimatedAnnualMileage: string;
};
export const updateCar = async (
  carId: number,
  payload: Partial<UpdateCarPayload>
) => {
  const url = `/api/car/car/${carId}/update/`;
  try {
    const response = await client.put(url, payload);
    return response.data;
  } catch (error) {
    console.error('❌ Erreur updateCar:', error);
    throw error;
  }
};
