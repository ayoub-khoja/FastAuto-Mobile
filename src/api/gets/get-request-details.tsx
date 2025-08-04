import { type ServiceRequest } from '@/types/service-request'; // Assuming the interface is defined here

import { client } from '../common';

export const getServiceRequestData = async (
  requestId: string
): Promise<ServiceRequest> => {
  try {
    const API_URL = `/api/service_request/service-request/${requestId}/`;
    const response = await client.get(API_URL);
    return response.data.data as ServiceRequest;
  } catch (error: any) {
    console.error('Error fetching service request:', error);
    throw error?.response?.data || error;
  }
};
