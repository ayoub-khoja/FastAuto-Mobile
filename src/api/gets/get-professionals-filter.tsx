import { type Professional_Filter } from '@/types/professionals-filter';

import { client } from '../common';

export const getProfessionalsByCareer = async (
  careerName: string
): Promise<Professional_Filter[]> => {
  try {
    const encodedCareer = encodeURIComponent(careerName);
    const response = await client.get(
      `/api/users/professional-filter/list/?career_name=${encodedCareer}`
    );

    const data = response.data.data;

    return Array.isArray(data) ? data : [];
  } catch (error: any) {
    console.error('Erreur API:', error);
    throw error?.response?.data || error;
  }
};
