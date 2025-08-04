import { client } from '../common';

export interface Municipality {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

export interface Professional {
  user: { username: string };
  career: { name: string };
  logo: string;
  companyAddress: {
    city: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  municipality?: Municipality | null;
  selectionId?: number | null;
}

export const getProfessionals = async (
  requestId: string
): Promise<Professional[]> => {
  const API_URL = `/api/service_request/service-request/filter/${requestId}`;

  try {
    const response = await client.get(API_URL);

    const dataArray = response.data?.data;

    if (!Array.isArray(dataArray)) {
      throw new Error(
        'La propriété response.data.data n’est pas un tableau ou est undefined'
      );
    }

    return dataArray.map((entry: any) => ({
      id: entry.id,
      user: entry.user || { username: '' },
      username: entry.username || '',
      phoneNumber: entry.phoneNumber || '',
      companyName: entry.companyName || '',
      companyPhoneNumber: entry.companyPhoneNumber || '',
      companyAddress: entry.companyAddress || {
        city: '',
        country: '',
        latitude: 0,
        longitude: 0,
      },
      municipality: entry.municipality || null,
      bio: entry.bio || '',
      presentationVideo: entry.presentationVideo || '',
      logo: entry.logo || '',
      statusAvailable: entry.statusAvailable ?? false,
      badge: entry.badge || '',
      career: entry.career || { name: '', icon: '' },
      type: entry.type || '',
      services: entry.services || [],
      professionalSubscription: entry.professionalSubscription || null,
      isAvailableForNormalRequests: entry.isAvailableForNormalRequests ?? false,
      isAvailableForUrgentRequests: entry.isAvailableForUrgentRequests ?? false,
      messengerUrl: entry.messengerUrl || null,
      whatsappUrl: entry.whatsappUrl || null,
      selectionId: entry.selectionId || null,
      distanceKm: entry.distanceKm || null,
    }));
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
