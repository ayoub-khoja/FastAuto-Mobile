// src/api/posts/add-report-professionals-reviews.ts
import { client } from '@/api/common';

export type ReviewsReportPayload = {
  reported_review_id: number;
  reason: number;
};

export const createReviewsReport = async (payload: ReviewsReportPayload) => {
  try {
    const response = await client.post(
      'api/users/review-report/create/',
      payload
    );
    return response.data;
  } catch (error) {
    console.error('❌ Erreur API createReviewsReport :', error);
    throw error;
  }
};
