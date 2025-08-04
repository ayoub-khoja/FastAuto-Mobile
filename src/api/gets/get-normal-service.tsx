import { client } from '../common';

export const GetNormalService = async () => {
  const API_URL = '/api/service_request/service/list-by-urgency/?urgent=false';
  try {
    const response = await client.get(API_URL);

    if (response.data.data && Array.isArray(response.data.data)) {
      const filteredData = response.data.data.map((item: any) => {
        return {
          id: item.id,
          mainServiceName: item.name,
          subServices: item.subServices.map((sub: any) => ({
            id: sub.id,
            name: sub.name,
          })),
          icon: item.icon,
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
