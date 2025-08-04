import AsyncStorage from '@react-native-async-storage/async-storage';

import { type ServiceRequestItem } from '@/types/services-request-professionals-wait';

import { client } from '../common';

export const fetchInProgressRequests = async (): Promise<
  ServiceRequestItem[]
> => {
  try {
    const professionalId = await AsyncStorage.getItem('userId');

    if (!professionalId) throw new Error('ID professionnel non trouvé');

    const url = `api/service_request/service-request/pro/${professionalId}/in-progress/`;
    const response = await client.get(url);
    const data = response.data?.data ?? [];

    return data.map((item: any) => ({
      id: item.id,
      clientDetails: item.clientDetails,
      carDetails: item.carDetails,
      preferredDate: item.preferredDate,
      serviceMode: item.serviceMode,
      createdAt: item.createdAt,
      requestType: item.requestType,
      reportDetails: item.reportDetails,
      serviceDetails: item.serviceDetails,
      serviceRequestCount: item.serviceRequestCount,
      status: item.status,
      statusProfessional: item.statusProfessional,
      location: item.location,
      municipality: item.municipality,
      latitude: item.latitude,
      longitude: item.longitude,
      professionalDetails: item.professionalDetails,
    }));
  } catch (error: any) {
    console.error(
      '❌ Erreur lors du fetch des demandes en cours :',
      error?.message || error
    );
    return [];
  }
};
