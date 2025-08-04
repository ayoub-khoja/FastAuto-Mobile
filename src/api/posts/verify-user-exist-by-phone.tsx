import { client } from '@/api/common';

export type VerifyUserExistPayload = {
  phone_number: string;
};

export const verifyUserExistByPhone = async (
  payload: VerifyUserExistPayload
) => {
  try {
    const response = await client.post(
      '/api/users/user/verify-user-exist-by-phone/',
      payload
    );
    return response.data;
  } catch (error) {
    console.error('❌ Erreur API verifyUserExistByPhone :', error);
    throw error;
  }
};
