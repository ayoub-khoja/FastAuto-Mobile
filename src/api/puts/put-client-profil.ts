/* eslint-disable unicorn/filename-case */

import { client } from '../common'; // Ton client axios configuré

interface UpdateClientPayload {
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  city?: string;
  image?: string;
}

interface UpdateClientResponse {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  city?: string;
  image?: string;
}

export const updateClientProfile = async (
  fieldsToUpdate: UpdateClientPayload,
  imageUri?: string
): Promise<UpdateClientResponse> => {
  try {
    if (imageUri) {
      // 🖼️ Si une image est fournie, envoyer avec FormData
      const fileName = imageUri.split('/').pop() || 'profile.jpg';
      const formData = new FormData();
      formData.append('image', {
        uri: imageUri,
        name: fileName,
        type: 'image/jpeg',
      } as any);

      const response = await client.put(
        '/api/users/client/update-image',
        formData
      );

      if (!response.data.success || !response.data.data?.image) {
        throw new Error(
          response.data.message || "Échec de la mise à jour de l'image."
        );
      }

      return {
        image: response.data.data.image,
      };
    } else {
      // Sinon, update des autres champs simples JSON
      const response = await client.put(
        '/api/users/client/update',
        fieldsToUpdate
      );

      if (!response.data.success || !response.data.data?.user) {
        throw new Error(
          response.data.message || 'Échec de la mise à jour du profil.'
        );
      }

      const user = response.data.data.user;

      return {
        firstName: user.firstName,
        lastName: user.lastName,
        phoneNumber: user.phoneNumber,
        city: user.city,
      };
    }
  } catch (error: any) {
    console.error(
      'Erreur update profile client:',
      error?.response?.data || error.message
    );
    throw new Error(
      error?.response?.data?.message || error.message || 'Erreur inattendue.'
    );
  }
};
