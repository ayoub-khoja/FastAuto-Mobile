import { client } from '../common'; // Your configured axios client
export interface SubService {
  id: number;
  subserviceName: string;
  isAvailableAtHome: boolean;
}
export interface Service {
  id: number;
  name: string;
  icon: string | null;
  isUrgent: boolean;
  subServices: SubService[];
}
export interface City {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}
export interface Career {
  id: number;
  name: string;
  icon: string | null;
}
export interface User {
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
}
export interface ProfessionalSubscription {
  id: number;
  name: string;
}
export interface Professional {
  id: number;
  user: User;
  username: string;
  phoneNumber: string;
  companyName: string;
  companyAddress: City;
  companyPhoneNumber: string;
  services: Service[];
  bio: string;
  presentationVideo: string | null;
  logo: string | null;
  statusAvailable: boolean;
  badge: string;
  career: Career;
  type: string;
  professionalSubscription: ProfessionalSubscription | null;
  isAvailableForNormalRequests: boolean;
  isAvailableForUrgentRequests: boolean;
  messengerUrl: string;
  whatsappUrl: string;
  createdAt: string;
  profileCompletion: number;
}
export const getProfessionalData = async (
  professionalId: number
): Promise<Professional> => {
  try {
    const API_URL = `/api/users/professional/${professionalId}/`; // Use userId here to fetch the data
    const response = await client.get(API_URL);
    const data = response.data.data;
    return {
      id: data.id,
      user: data.user,
      username: data.username,
      phoneNumber: data.phoneNumber,
      companyName: data.companyName,
      companyAddress: data.companyAddress,
      services: data.services,
      bio: data.bio,
      presentationVideo: data.presentationVideo,
      logo: data.logo,
      statusAvailable: data.statusAvailable,
      badge: data.badge,
      career: data.career,
      type: data.type,
      companyPhoneNumber: data.companyPhoneNumber,
      professionalSubscription: data.professionalSubscription,
      isAvailableForNormalRequests: data.isAvailableForNormalRequests,
      isAvailableForUrgentRequests: data.isAvailableForUrgentRequests,
      messengerUrl: data.messengerUrl,
      whatsappUrl: data.whatsappUrl,
      createdAt: data.createdAt,
      profileCompletion: data.profileCompletion,
    };
  } catch (error: any) {
    console.error('Error fetching professional data:', error);
    throw error?.response?.data || error;
  }
};
