import { client } from '../common';

export interface VerifyCodePayload {
  phoneNumber: string;
  verificationCode: string;
}

export const verifyPhoneCode = async (data: VerifyCodePayload) => {
  const API_URL = '/api/users/user/verify-code/';

  try {
    const response = await client.post(API_URL, data);
    return response.data;
  } catch (error: any) {
    console.error('Erreur API:', error);
    throw error?.response?.data || error;
  }
};
