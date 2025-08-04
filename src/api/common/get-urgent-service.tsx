import { client } from '../common';

export const GetUrgentService = async () => {
  const API_URL = '/api/service_request/service/list-by-urgency/?urgent=true';
  try {
    const response = await client.get(API_URL);

    if (response.data.data && Array.isArray(response.data.data)) {
      const filteredData = response.data.data.map((item: any) => {
        let serviceName = item.name;
        if (typeof serviceName === 'object' && serviceName !== null) {
          serviceName =
            serviceName.fr || serviceName.en || serviceName.ar || 'Service';
        }
        if (typeof serviceName !== 'string') {
        }

        return {
          id: item.id,
          mainServiceName: serviceName,
          icon: item.icon,
          subServices: item.subServices ?? [],
        };
      });
      return filteredData;
    } else {
      console.error(
        'La réponse ne contient pas un tableau valide dans "data":',
        response.data
      );
      return [];
    }
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
