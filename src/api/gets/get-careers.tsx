import { client } from '../common';

export interface SubService {
  id: number;
  name: string;
}

export interface Service {
  id: number;
  name: string;
  icon: string;
  isUrgent: boolean;
  subServices: SubService[];
}

export interface Career {
  id: number;
  name: string;
  icon: string;
  services: Service[];
}

export const getCareers = async (): Promise<Career[]> => {
  try {
    const response = await client.get('/api/users/careers/');
    return response.data.data;
  } catch (error: any) {
    console.error('Erreur lors de la récupération des carrières:', error);
    throw error?.response?.data || error;
  }
};
