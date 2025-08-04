import { client } from '../common';
export type CreateReviewPayload = {
  client_id: number;
  professional_id: number;
  rating: number;
  comment: string;
};
export const createReview = async (data: CreateReviewPayload) => {
  const API_URL = '/api/users/client-review/create';
  try {
    const response = await client.post(API_URL, data);
    return response.data;
  } catch (error: any) {
    console.error('Erreur createReview:', error);
    throw error?.response?.data || error;
  }
};
