import { client } from '../common';

export const deleteCar = async (carId: number): Promise<boolean> => {
  try {
    await client.delete(`/api/car/car/${carId}/delete/`);
    return true; // Suppression réussie
  } catch (error: any) {
    console.error('Erreur lors de la suppression de la voiture:', error);
    throw error?.response?.data || error;
  }
};
