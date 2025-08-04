import { client } from '@/api/common';

export interface ClientReview {
  id: number;
  rating: number;
  createdAt: string;
  comment: string;
  client: {
    firstName: string;
    lastName: string;
    user: {
      image: string;
      email: string;
      phoneNumber: string;
    };
  };
}

// To fetch reviews and adapt the structure of client
export const getClientReviews = async (
  professionalId: number
): Promise<ClientReview[]> => {
  // Fetch client reviews for a professional
  const response = await client.get(
    `/api/users/client-review/professional/${professionalId}/reviews/`
  );

  const reviewsData = response.data.data;

  // Map the reviews data to a structured format containing only the required fields
  return reviewsData.map((review: any) => ({
    id: review.id,
    rating: review.rating,
    createdAt: review.createdAt,
    comment: review.comment,
    client: {
      firstName: review.client.firstName,
      lastName: review.client.lastName,
      user: {
        image: review.client.user.image, // Image under user
        email: review.client.user.email,
        phoneNumber: review.client.user.phoneNumber,
      },
    },
  }));
};
