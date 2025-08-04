import { client } from '../common';

interface NewLocation {
  company_address_id: number;
  company_phone_number: string;
  is_primary: boolean;
  professional_user: { id: number };
}

export const addWorkLocation = async (
  newLocation: NewLocation
): Promise<any> => {
  try {
    const payload = {
      ...newLocation,
      professional_user: newLocation.professional_user.id, // Transforme l'objet en ID
    };

    const response = await client.post(
      '/api/users/professional/add-work-location/',
      payload
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || 'Échec de l’ajout de la localisation.'
      );
    }

    return response.data.data; // ✅ Retourne la localisation ajoutée
  } catch (error: any) {
    console.error('Erreur lors de l’ajout de la localisation :', error.message);
    throw new Error(
      error?.response?.data?.message ||
        'Erreur lors de l’ajout de la localisation.'
    );
  }
};
