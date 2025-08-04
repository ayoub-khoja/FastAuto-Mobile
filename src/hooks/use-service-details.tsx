import { useEffect, useState } from 'react';

import { client } from '@/api/common'; // Chemin à adapter selon ton projet

export function useServiceDetails(serviceId?: number) {
  const [subServices, setSubServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!serviceId) return;

    const fetchServiceDetails = async () => {
      try {
        setLoading(true);

        const response = await client.get(
          `/api/service_request/service/get/${serviceId}`
        );
        const result = response.data;

        const subServices = result?.data?.subServices ?? [];

        const mapped = subServices.map((s: any) => ({
          id: s.id,
          subserviceName: s.name,
        }));

        setSubServices(mapped);
      } catch (error: any) {
        console.error('Erreur lors du chargement du service :', error);
        setSubServices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchServiceDetails();
  }, [serviceId]);

  return { subServices, loading };
}
