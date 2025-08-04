import { useEffect, useState } from 'react';

import {
  getUserDetails,
  type User,
} from '@/api/gets/get-professionnal-contact';

export const useMediaPage = (visible: boolean, userId: number) => {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (userId) {
          const data = await getUserDetails(userId);
          setUserData(data);
        }
      } finally {
        setLoading(false);
      }
    };

    if (visible && userId) {
      setLoading(true);
      fetchUser();
    }
  }, [visible, userId]);

  return { userData, loading };
};
