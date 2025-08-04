/* eslint-disable */
import { client } from '../common';
import { City } from '../gets/get-client';

export interface User {
  id: number;
  email: string;
  username: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  userType: 'Client' | 'Professional';
  image: string | null;
  isDeleted: boolean;
  isSuspended: boolean;
  suspensionStartDate: string | null;
  suspensionEndDate: string | null;
  city: City;
  createdAt: string;
}


export const updateUserData = async (
  updatedUser: Partial<User>
): Promise<User> => {
  const API_URL = `/api/users/client-user/update/0/`;
  try {
    const response = await client.put(API_URL, updatedUser);
    return response.data.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
