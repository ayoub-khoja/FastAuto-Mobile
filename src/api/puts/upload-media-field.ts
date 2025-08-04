import { client } from '../common'; // Ton client Axios configuré

export const uploadMediaField = async (
  field: 'image' | 'logo',
  uri: string
): Promise<string> => {
  const fileName = uri.split('/').pop() || `${field}.jpg`;

  const formData = new FormData();
  formData.append(field, {
    uri,
    name: fileName,
    type: 'image/jpeg',
  } as any);

  try {
    const response = await client.put(
      '/api/users/professional/update/',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    const data = response.data;

    if (!data.success) {
      throw new Error(data.message || `Échec de la mise à jour de ${field}`);
    }
    return uri;
  } catch (error: any) {
    console.error(
      'Erreur upload media:',
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.message || error.message || 'Erreur inconnue'
    );
  }
};
