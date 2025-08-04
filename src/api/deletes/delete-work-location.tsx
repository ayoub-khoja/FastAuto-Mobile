import { client } from '../common'; // Ton client Axios

export const deleteWorkLocation = async (
  locationId: number
): Promise<string> => {
  try {
    const response = await client.delete(
      `/api/users/professional/delete-work-location/${locationId}/`
    );
    return response.data.message || 'Work location deleted successfully'; // Retourne le message du serveur
  } catch (error: any) {
    console.error('Erreur lors de la suppression du lieu de travail:', error);
    throw (
      error?.response?.data?.message ||
      'Erreur lors de la suppression du lieu de travail'
    );
  }
};
