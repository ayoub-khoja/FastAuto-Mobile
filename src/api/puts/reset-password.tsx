import { client } from '../common';
export interface CreatePasswordPayload {
  phoneNumber: string;
  password: string;
  confirmPassword: string;
}
export const createPasswordByPhone = async (data: CreatePasswordPayload) => {
  const API_URL = '/api/users/user/create-password-by-phone/';
  try {
    const response = await client.post(API_URL, data);
    return response.data.data;
  } catch (error: any) {
    console.error('Erreur API create-password:', error);
    throw error?.response?.data || error;
  }
};
