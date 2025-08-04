import { useEffect, useState } from 'react';

import { getClientReviews } from '@/api/gets/get-client-review';

export interface Review {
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

const useReviews = (profId: number) => {
  console.log('useReviews called with profId:', profId);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        // Use profId directly rather than fetching from AsyncStorage
        const fetchedReviews = await getClientReviews(profId);
        setReviews(fetchedReviews);
      } catch (err) {
        console.error('Error fetching reviews:', err);
        setError('Failed to load reviews');
      } finally {
        setLoading(false);
      }
    };

    if (profId) {
      fetchReviews();
    } else {
      setError('Professional ID is required');
      setLoading(false);
    }
  }, []); // Run the effect when profId changes

  return { reviews, loading, error };
};

export default useReviews;
