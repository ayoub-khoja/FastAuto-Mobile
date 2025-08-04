import AsyncStorage from '@react-native-async-storage/async-storage';

import { client } from '../common'; // Your configured axios client

export interface SubService {
  id: number;
  subserviceName: string; // Add subserviceName if it exists in your data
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
  companyPhoneNumber?: string; // Ajouté
  companyAddress: City;
  services: Service[];
  professionalSubservices?: {
    id: number;
    service: number;
    name: string;
  }[]; // ✅ Ajouté
  bio: string;
  presentation_video: string | null;
  logo: string | null;
  statusAvailable: boolean;
  badge: string;
  career: Career;
  type: string;
  professionalSubscription: ProfessionalSubscription | null;
  isAvailableForNormalRequests: boolean;
  isAvailableForUrgentRequests: boolean;
  messenger_url: string;
  whatsapp_url: string;
  createdAt: string;
  profileCompletion: number;
}

export const updateProfessionalData = async (
  updates: Partial<User>
): Promise<User> => {
  try {
    const API_URL = `/api/users/professional/update/`; // Route pour mettre à jour les données
    const response = await client.put(API_URL, updates);
    return response.data.data.user;
    // Retourne les données mises à jour de l'utilisateur
  } catch (error: any) {
    console.error('Error updating professional data:', error);
    throw error?.response?.data || error;
  }
};

// ✅ Fonction existante pour récupérer les données professionnelles
export const getProfessionalData = async (): Promise<Professional> => {
  const userId = await AsyncStorage.getItem('userId'); // récupère l'userId du pro

  if (!userId) {
    throw new Error('userId not found in storage.');
  }

  try {
    const API_URL = `/api/users/professional/${userId}/`; // Route basée sur userId
    const response = await client.get(API_URL);
    const data = response.data.data;

    return {
      id: data.id,
      user: data.user,
      username: data.username,
      phoneNumber: data.phoneNumber,
      companyName: data.companyName,
      companyPhoneNumber: data.companyPhoneNumber, // ✅ Ajouté
      companyAddress: data.companyAddress,
      services: data.services,
      professionalSubservices: data.professionalSubservices, // ✅ Ajouté
      bio: data.bio,
      presentation_video: data.presentation_video,
      logo: data.logo,
      statusAvailable: data.statusAvailable,
      badge: data.badge,
      career: data.career,
      type: data.type,
      professionalSubscription: data.professionalSubscription,
      isAvailableForNormalRequests: data.isAvailableForNormalRequests,
      isAvailableForUrgentRequests: data.isAvailableForUrgentRequests,
      messenger_url: data.messengerUrl,
      whatsapp_url: data.whatsappUrl,
      createdAt: data.createdAt,
      profileCompletion: data.profileCompletion,
    };
  } catch (error: any) {
    console.error('Error fetching professional data by userId:', error);
    throw error?.response?.data || error;
  }
};
