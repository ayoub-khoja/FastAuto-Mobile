import { client } from '../common';
export interface User {
  id: number;
  phoneNumber: string;
  messengerUrl: string | null;
  whatsappUrl: string | null;
}
export const getUserDetails = async (id: number): Promise<User> => {
  if (!id) {
    throw new Error('User ID is required');
  }
  const API_URL = `/api/users/professional/${id}/`;

  try {
    const response = await client.get(API_URL);
    const userData = response.data.user;

    return {
      id: userData.id,
      phoneNumber: userData.phoneNumber,
      messengerUrl: userData.messengerUrl,
      whatsappUrl: userData.whatsappUrl,
    };
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
