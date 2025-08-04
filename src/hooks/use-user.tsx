import { useEffect, useState } from 'react';

import { getUserData, type User } from '@/api/gets/get-client';

export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getUserData();
        setUser(data);
      } catch (err: any) {
        setError('Impossible de charger les données utilisateur');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { user, loading, error };
};
