// src/hooks/useInProgressRequests.ts
import { useEffect, useState } from 'react';

import { getInProgressRequests } from '@/api/gets/get-in-progress-requests-client';
import { type CompletedRequest } from '@/types/completed-request';

export const useInProgressRequests = () => {
  const [data, setData] = useState<CompletedRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const requests = await getInProgressRequests();
        setData(requests);
      } catch (err: any) {
        setError(err?.message || 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};
