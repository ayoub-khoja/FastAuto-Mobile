import { useEffect, useState } from 'react';

import { getProfessionalData } from '@/api/gets/get-professional';

export interface SubService {
  id: number;
  subserviceName: string;
  isAvailableAtHome: boolean;
}

export interface Service {
  id: number; // or string depending on your needs (keep consistent)
  name: string;
  icon: string | null;
  isUrgent: boolean; // Make sure `isUrgent` is here
  subServices: SubService[];
}

// Career field type with id, name, and icon
export interface Career {
  id: number;
  name: string;
  icon: string | null;
}

// User type
export interface User {
  id: number;
  email: string;
  username: string;
  phoneNumber: string | null;
  firstName: string;
  lastName: string;
  userType: string;
  image: string | null;
  isDeleted: boolean;
  isSuspended: boolean;
}

// ProfessionalUser interface type to be used in this hook
export interface ProfessionalUser {
  id: number;
  user: User;
  username: string;
  companyName: string;
  companyAddress: {
    id: number;
    city: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  services: Service[];
  bio: string;
  presentationVideo: string | null;
  logo: string | null;
  career: Career;
  messengerUrl: string;
  whatsappUrl: string;
  phoneNumber: string | null;
  companyPhoneNumber: string | null;
  statusAvailable: boolean;
  badge: string | null;
  profileCompletion: number;
  isAvailableForNormalRequests: boolean;
  isAvailableForUrgentRequests: boolean;
}
export const useProfile = (professionalId: number) => {
  const [profile, setProfile] = useState<ProfessionalUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const data = await getProfessionalData(professionalId); // Utilise l'ID professionnel
        setProfile(data);
      } catch (err) {
        setError('Error fetching profile data');
      } finally {
        setLoading(false);
      }
    };

    if (professionalId) {
      fetchProfileData();
    }
  }, [professionalId]);

  return { profile, loading, error };
};
