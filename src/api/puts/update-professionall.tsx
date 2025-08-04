import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

import { client } from '../common';

interface UpdateProfessionalPayload {
  career?: number;
  company_name?: string;
  first_name?: string;
  last_name?: string;
  whatsapp_url?: string;
  messenger_url?: string;
  bio?: string;
  presentation_video?: string;
  phone_number?: string;
  services?: number[];
  professional_subservices?: { service: number; name: string }[];
  is_available_for_normal_requests?: boolean;
  is_available_for_urgent_requests?: boolean;
}

interface ProfessionalUser {
  id: number;
  user: any;
  company_name: string;
  company_address: any;
  career: { id: number; name: string; icon: string };
  whatsapp_url: string;
  messenger_url: string;
  [key: string]: any;
}

export const updateProfessionalProfile = async (
  fieldsToUpdate: UpdateProfessionalPayload
): Promise<ProfessionalUser> => {
  const res = await client.put(
    '/api/users/professional/update/',
    fieldsToUpdate
  );

  return res.data.data;
};

export const getProfessionalProfile = async (): Promise<ProfessionalUser> => {
  const token = await AsyncStorage.getItem('accessToken');
  if (!token) throw new Error('Token manquant');

  const res = await client.get('/api/users/professional/me/');

  return res.data.data;
};

export const useProfessionalProfile = () => {
  const [user, setUser] = useState<ProfessionalUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [messengerUrl, setMessengerUrl] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const profile = await getProfessionalProfile();
        setUser(profile);
        setCompanyName(profile.company_name || '');
        setWhatsappUrl(profile.whatsapp_url || '');
        setMessengerUrl(profile.messenger_url || '');
      } catch {
        setUploadError('Erreur lors du chargement du profil');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const updateCareer = async (careerId: number) => {
    setIsUploading(true);
    try {
      const updatedUser = await updateProfessionalProfile({ career: careerId });
      setUser(updatedUser);
    } catch {
      setUploadError('Erreur lors de la mise à jour de la carrière');
    } finally {
      setIsUploading(false);
    }
  };

  const save = async () => {
    setIsUploading(true);
    try {
      const updatedUser = await updateProfessionalProfile({
        company_name: companyName,
        whatsapp_url: whatsappUrl,
        messenger_url: messengerUrl,
      });
      setUser(updatedUser);
    } catch {
      setUploadError('Erreur lors de la mise à jour du profil');
    } finally {
      setIsUploading(false);
    }
    return true;
  };

  return {
    user,
    loading,
    isUploading,
    uploadError,
    updateCareer,
    companyName,
    setCompanyName,
    whatsappUrl,
    setWhatsappUrl,
    messengerUrl,
    setMessengerUrl,
    save,
  };
};
