import AsyncStorage from '@react-native-async-storage/async-storage';

import { type CompletedRequest } from '@/types/completed-request';

import { client } from '../common';

export const getInProgressRequests = async (): Promise<CompletedRequest[]> => {
  try {
    const userId = await AsyncStorage.getItem('userId');
    if (!userId) throw new Error('User ID not found in AsyncStorage');

    const response = await client.get(
      `/api/service_request/service-request/client/${userId}/in-progress/`
    );
    return response.data.data as CompletedRequest[];
  } catch (error: any) {
    console.error('❌ Error fetching in-progress requests:', error);
    throw error?.response?.data || error;
  }
};
