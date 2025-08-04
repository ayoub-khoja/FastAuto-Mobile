// ✅ Corrigé : src/api/posts/add-professional-client-repport.ts
import { client } from '@/api/common';

export type ProfReportPayload = {
  reported_professional_id: number;
  reason: number; // ✅ un seul ID, pas un tableau
};

export const createProfReport = async (payload: ProfReportPayload) => {
  try {
    const response = await client.post(
      '/api/users/professional-report/create/',
      payload
    );
    return response.data;
  } catch (error) {
    console.error('❌ Erreur API createClientReport :', error);
    throw error;
  }
};
