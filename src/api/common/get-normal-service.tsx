import { client } from '../common';

export const GetNormalService = async () => {
  const API_URL = '/api/service_request/service/list-by-urgency/?urgent=false';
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
          serviceName = 'Service';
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
      return [];
    }
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
