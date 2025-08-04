import AsyncStorage from '@react-native-async-storage/async-storage';

import { client } from '../common';

export interface City {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}
export interface User {
  id: number;
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  userType: string;
  image: string | null;
  isDeleted: boolean;
  isSuspended: boolean;
  suspensionStartDate: string | null;
  suspensionEndDate: string | null;
  city: City;
  createdAt: string;
}
export const getUserData = async (): Promise<User> => {
  try {
    const userId = await AsyncStorage.getItem('userId');
    if (!userId) {
      throw new Error('User ID not found in AsyncStorage');
    }
    const API_URL = `/api/users/client-user/${userId}`;
    const response = await client.get(API_URL);
    const userData = response.data.data;

    return {
      id: userData.id,
      email: userData.email,
      phoneNumber: userData.phoneNumber,
      firstName: userData.firstName,
      lastName: userData.lastName,
      userType: userData.userType,
      image: userData.user?.image || null,
      isDeleted: userData.user?.isDeleted || false,
      isSuspended: userData.user?.isSuspended || false,
      suspensionStartDate: userData.user?.suspensionStartDate || null,
      suspensionEndDate: userData.user?.suspensionEndDate || null,
      city: userData.city,
      createdAt: userData.createdAt,
    };
  } catch (error: any) {
    console.error('Error fetching user data:', error);
    throw error?.response?.data || error;
  }
};
