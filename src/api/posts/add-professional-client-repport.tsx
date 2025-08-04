import { client } from '@/api/common';

export type ClientReportPayload = {
  reportedClientId: number;
  reportingProfessionalId: number;
  reason: string; // ✅ c'est une chaîne, pas un tableau
};

export const createClientReport = async (payload: ClientReportPayload) => {
  try {
    const response = await client.post(
      '/api/users/client-report/create/',
      payload
    );
    return response.data;
  } catch (error) {
    console.error('❌ Erreur API createClientReport :', error);
    throw error;
  }
};
