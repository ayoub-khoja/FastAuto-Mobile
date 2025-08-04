import { client } from '../common'; // Ton instance axios configurée

export interface ProfessionalUser {
  id: number;
  user: {
    id: number;
    email: string;
    username: string;
    phoneNumber: string;
    firstName: string;
    lastName: string;
    userType: string;
    image: string | null;
    isDeleted: boolean;
    isSuspended: boolean;
    suspensionStartDate: string | null;
    suspensionEndDate: string | null;
  };
  username: string;
  phoneNumber: string;
  companyName: string;
  companyPhoneNumber: string;
  companyAddress: {
    id: number;
    city: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  municipality: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
  };
  latitude: number | null;
  longitude: number | null;
  services: {
    id: number;
    name: string;
    icon: string;
    isUrgent: boolean;
    subServices: {
      subservice: number;
      subserviceName: string;
      isAvailableAtHome: boolean;
    }[];
  }[];
  bio: string;
  presentationVideo: string;
  logo: string;
  statusAvailable: boolean;
  badge: string;
  career: {
    id: number;
    name: string;
    icon: string;
  };
  type: string;
  professionalSubscription: any | null;
  isAvailableForNormalRequests: boolean;
  isAvailableForUrgentRequests: boolean;
  messengerUrl: string | null;
  whatsappUrl: string | null;
  createdAt: string;
  profileCompletion: number;
}

export const getProfessionalByUserId = async (
  userId: number
): Promise<ProfessionalUser> => {
  try {
    const response = await client.get(`/api/users/professional/${userId}/`);

    if (!response.data.success) {
      throw new Error('Failed to retrieve professional user');
    }

    return response.data.data as ProfessionalUser;
  } catch (error: any) {
    console.error('Erreur API:', error);
    throw error?.response?.data || error;
  }
};
