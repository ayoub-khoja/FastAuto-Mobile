import { client } from '../common';

/**
 * Supprime une demande de service en utilisant l'ID fourni.
 * @param requestId - L'ID de la requête à supprimer.
 */
export const deleteRequestById = async (requestId: string): Promise<void> => {
  try {
    if (!requestId) throw new Error('Aucun ID de requête fourni');

    await client.delete(
      `/api/service_request/service-request/delete/${requestId}/`
    );
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
