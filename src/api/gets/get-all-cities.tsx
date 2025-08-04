import { type City } from '@/types/location';

import { client } from '../common';

export const getCities = async (): Promise<City[]> => {
  const API_URL = '/api/users/cities/';

  try {
    const response = await client.get(API_URL);

    return response.data.data.map((item: any) => ({
      id: item.id,
      city: item.city,
      country: item.country,
      latitude: item.latitude,
      longitude: item.longitude,
      municipalities: item.municipalities.map((m: any) => ({
        id: m.id,
        name: m.name,
      })),
    }));
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};

export { City };
