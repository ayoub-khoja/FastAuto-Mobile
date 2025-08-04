import AsyncStorage from '@react-native-async-storage/async-storage';

import { type ServiceRequestItem } from '@/types/services-request-professionals-wait';

import { client } from '../common';

export const fetchInAcceptedRequests = async (): Promise<
  ServiceRequestItem[]
> => {
  try {
    const professionalId = await AsyncStorage.getItem('userId');

    if (!professionalId) throw new Error('ID professionnel non trouvé');

    const url = `/api/service_request/service-request/pro/${professionalId}/accepted/`;

    const response = await client.get(url);

    const data = response.data?.data ?? [];

    return data.map((item: any) => ({
      clientDetails: item.clientDetails,
      carDetails: item.carDetails,
      preferredDate: item.preferredDate,
      professionalDetails: item.professionalDetails,
      serviceMode: item.serviceMode,
    }));
  } catch (error: any) {
    return [];
  }
};
