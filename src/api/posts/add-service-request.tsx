import { type ServiceRequestPayloadRequest } from '@/types/service-request-payload-request';

import { client } from '../common';
export const createServiceRequest = async (
  data: ServiceRequestPayloadRequest
) => {
  const API_URL = '/api/service_request/service-request/create/';
  try {
    const requestData = {
      ...data,
      status: data.status ?? 'En cours',
    };
    const response = await client.post(API_URL, requestData);
    return response.data;
  } catch (error: any) {
    console.error('Erreur lors de la création de la demande :', error);
    throw error?.response?.data || error;
  }
};
