import { client } from '../common';

export const deletePresentationVideo = async (): Promise<boolean> => {
  try {
    // No need to manually add the Authorization header if it's already configured in the client
    await client.delete('/api/users/professional/delete-presentation-video/');

    return true;
  } catch (error: any) {
    console.error(
      'Erreur lors de la suppression de la vidéo de présentation:',
      error
    );
    throw error?.response?.data || error;
  }
};
