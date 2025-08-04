import { client } from '../common';

export interface Municipality {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

export interface LocationPayload {
  city: string;
  id: number;
  country: string;
  municipalities: Municipality[];
}

export const getLocation = async (): Promise<LocationPayload[]> => {
  const API_URL = '/api/users/cities/';

  try {
    const response = await client.get(API_URL);
    return response.data.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
