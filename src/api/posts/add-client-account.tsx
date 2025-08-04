import { client } from '../common';

export type CreateClientUserData = {
  first_name: string;
  last_name: string;
  phone_number: string;
  is_from_tunis: boolean;
  password: string;
  city_id?: number;
  municipality_id?: number;
};

export const createClientUser = async (data: CreateClientUserData) => {
  const API_URL = 'api/users/client-user/create/';

  try {
    const response = await client.post(API_URL, {
      first_name: data.first_name,
      last_name: data.last_name,
      phone_number: data.phone_number,
      is_from_tunis: data.is_from_tunis,
      password: data.password,
      ...(data.is_from_tunis
        ? {
            municipality_id: data.municipality_id, // ✅ si de Tunis
          }
        : {
            city_id: data.city_id, // ✅ si hors Tunis
            municipality_id: data.municipality_id,
          }),
    });

    return response.data.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
