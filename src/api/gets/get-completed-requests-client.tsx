import AsyncStorage from '@react-native-async-storage/async-storage';

import { type CompletedRequest } from '@/types/completed-request';

import { client } from '../common';

export const getCompletedRequests = async (): Promise<CompletedRequest[]> => {
  try {
    const userId = await AsyncStorage.getItem('userId');
    if (!userId) throw new Error('User ID not found');

    const response = await client.get(
      `/api/service_request/service-request/client/${userId}/completed/`
    );
    return response.data.data as CompletedRequest[];
  } catch (error: any) {
    console.error('❌ Error fetching completed requests:', error);
    throw error?.response?.data || error;
  }
};
