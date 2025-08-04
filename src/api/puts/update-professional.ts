import AsyncStorage from '@react-native-async-storage/async-storage';

import { client } from '../common'; // Assuming this is your Axios client instance

// src/api/types/professional.type.ts
// Types
export interface SubService {
  id: number;
  name: string;
}

export interface Service {
  id: number;
  name: string;
  icon: string;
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
  icon: string;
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
  suspensionStartDate: string | null;
  suspensionEndDate: string | null;
}

export interface Professional {
  id: number;
  user: User;
  username: string;
  phoneNumber: string;
  companyName: string;
  companyAddress: City;
  services: Service[];
  bio: string;
  presentationVideo: string | null;
  logo: string | null;
  statusAvailable: boolean;
  badge: string;
  career: Career;
  type: string;
  professionalSubscription: any; // ou null ou un autre type si besoin
  isAvailableForNormalRequests: boolean;
  isAvailableForUrgentRequests: boolean;
  messengerUrl: string;
  whatsappUrl: string;
  createdAt: string;
  profileCompletion: number;
}

// Helper function to determine MIME type based on file extension
const getMimeType = (fileName: string): string => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  const mimeTypes: { [key: string]: string } = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    bmp: 'image/bmp',
    tiff: 'image/tiff',
    webp: 'image/webp',
  };
  return mimeTypes[extension || ''] || 'application/octet-stream';
};

export const ProfessionalApiService = {
  // Get professional data
  async getProfessionalData(): Promise<Professional> {
    try {
      const response = await client.get('/api/users/professional/'); // client handles the Authorization header

      return response.data;
    } catch (error) {
      console.error('Error fetching professional data:', error);
      throw error;
    }
  },

  // Update professional logo
  async updateProfessionalLogo(
    imageUri: string
  ): Promise<{ success: boolean; data?: { logo: string }; message?: string }> {
    try {
      const token = await AsyncStorage.getItem('accessToken');
      if (!token) {
        throw new Error('Authentication token missing');
      }

      const formData = new FormData();
      const imageName = imageUri.split('/').pop() || 'logo.jpg';
      const imageType = getMimeType(imageName);

      const imageFile = {
        uri: imageUri.startsWith('file://')
          ? imageUri.replace('file://', '')
          : imageUri,
        name: imageName,
        type: imageType,
      };

      formData.append('logo', imageFile as any);

      const response = await client.put(
        '/api/users/professional/update/',
        formData // no need for headers, client already handles Authorization
      );

      return response.data;
    } catch (error) {
      console.error('Error updating professional logo:', error);
      throw error;
    }
  },

  // Sign out
  async signOut(): Promise<void> {
    try {
      await AsyncStorage.removeItem('accessToken');
    } catch (error) {
      console.error('Error during sign out:', error);
      throw error;
    }
  },
};
