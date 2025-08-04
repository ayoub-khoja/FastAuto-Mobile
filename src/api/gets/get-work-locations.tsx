import { client } from '../common'; // Ton client Axios

export const getWorkLocations = async (): Promise<any[]> => {
  try {
    const response = await client.get(
      '/api/users/professional/work-locations/'
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || 'Failed to fetch work locations'
      );
    }

    return response.data.data;
  } catch (error: any) {
    throw (
      error?.response?.data?.message ||
      'Erreur lors de la récupération des lieux de travail'
    );
  }
};
