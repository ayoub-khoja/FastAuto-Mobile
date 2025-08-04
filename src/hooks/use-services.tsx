import { useEffect, useState } from 'react';

import { GetNormalService } from '@/api/common/get-normal-service';
import { GetUrgentService } from '@/api/common/get-urgent-service';
import type { Service } from '@/types/service';

export function useServices() {
  const [urgentServices, setUrgentServices] = useState<Service[]>([]);
  const [normalServices, setNormalServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError(null);

        const [urgent, normal] = await Promise.all([
          GetUrgentService(),
          GetNormalService(),
        ]);

        setUrgentServices(urgent);
        setNormalServices(normal);
      } catch (err) {
        setError('Failed to fetch services');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return {
    urgentServices,
    normalServices,
    loading,
    error,
  };
}
