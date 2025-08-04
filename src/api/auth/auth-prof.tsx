import { client } from '../common';

export interface LoginPayload {
  phoneNumber: string;
  password: string;
}

export const loginWithPhone = async (data: LoginPayload) => {
  const API_URL = 'api/users/login-phone/';

  try {
    const response = await client.post(API_URL, data);
    return response.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
