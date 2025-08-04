import { client } from '../common';

export type MapProfessional = {
  id: string;
  name: string;
  latitude: number | string;
  longitude: number | string;
  image: string;
};

export const getAllProfessionals = async (): Promise<MapProfessional[]> => {
  try {
    const response = await client.get('/api/users/professional/list_all/');
    return response.data.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des professionnels:', error);
    throw error;
  }
};
