import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

import {
  getProfessionalData,
  type Professional,
} from '@/api/gets/get-professinal-params';
import { type SubserviceSelection } from '@/types/shared';

const BASE_URL = 'https://fastauto.site';

export function useProfileData() {
  const [user, setUser] = useState<Professional | null>(null);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [logoUri, setLogoUri] = useState<string | null>(null);
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [messengerUrl, setMessengerUrl] = useState('');
  const [bio, setBio] = useState('');
  const [services, setServices] = useState<number[]>([]);
  const [professionalSubservices, setProfessionalSubservices] = useState<
    SubserviceSelection[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshUserData = useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem('accessToken');
      if (!token) return;

      const data = await getProfessionalData();
      setUser(data);

      if (data.user?.image) setImageUri(BASE_URL + data.user.image);
      if (data.logo) setLogoUri(BASE_URL + data.logo);
      if (data.presentation_video)
        setVideoUri(BASE_URL + data.presentation_video);

      setCompanyName(data.companyName || '');
      setWhatsappUrl(data.whatsapp_url || '');
      setMessengerUrl(data.messenger_url || '');
      setBio(data.bio || '');

      if (data.services) {
        setServices(data.services.map((s: any) => s.id));
        setProfessionalSubservices(
          data.services.flatMap((s: any) =>
            s.subServices.map((sub: any) => ({
              service_id: s.id, // 🔑 Ajoute cette ligne
              sub_service: sub.subservice,
              atelier: !sub.isAvailableAtHome,
              domicile: sub.isAvailableAtHome,
            }))
          )
        );
      }
    } catch {
      setError('Unable to load profile.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUserData();
  }, [refreshUserData]);

  return {
    user,
    imageUri,
    logoUri,
    videoUri,
    companyName,
    whatsappUrl,
    messengerUrl,
    bio,
    services,
    professionalSubservices,
    loading,
    error,
    setUser,
    setImageUri,
    setLogoUri,
    setVideoUri,
    setCompanyName,
    setWhatsappUrl,
    setMessengerUrl,
    setBio,
    setServices,
    setProfessionalSubservices,
    refreshUserData,
  };
}
