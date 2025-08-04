import { client } from '../common';

export const updateWorkLocation = async (
  locationId: number,
  updatedData: any
) => {
  try {
    const response = await client.put(
      `/api/users/professional/update-work-location/${locationId}/`,
      updatedData
    );

    return response.data.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || 'Erreur inconnue'
    );
  }
};
