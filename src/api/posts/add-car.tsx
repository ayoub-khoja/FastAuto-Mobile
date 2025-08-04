import { client } from '../common';
export type CreateCarPayload = {
  owner: number;
  brand: number;
  model: number;
  year: number;
  currentMileage: number;
  lastOilChangeDate: string;
  batteryInstallationDate: string;
  estimatedAnnualMileage: string;
};
export const createCar = async (data: CreateCarPayload) => {
  const API_URL = '/api/car/car/create/';
  try {
    const response = await client.post(API_URL, data);
    return response.data;
  } catch (error: any) {
    console.error('Erreur createCar:', error);
    throw error?.response?.data || error;
  }
};
