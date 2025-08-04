import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback } from 'react';

import { client } from '@/api/common';

import { type useProfileData } from './use-professional-prams';

export function useProfileSave(data: ReturnType<typeof useProfileData>) {
  const {
    companyName,
    whatsappUrl,
    messengerUrl,
    bio,
    services,
    professionalSubservices,
    setUser,
  } = data;

  const save = useCallback(
    async (customProfessionalSubservices?: typeof professionalSubservices) => {
      const seen = new Set<number>();
      const payloadSubs = (customProfessionalSubservices ?? professionalSubservices)
        .filter((sub) => {
          if (seen.has(sub.sub_service)) return false;
          seen.add(sub.sub_service);
          return true;
        })
        .map((sub) => ({
          subservice: sub.sub_service,
          is_available_at_home: sub.domicile,
        }));

      const payload = {
        company_name: companyName,
        whatsapp_url: whatsappUrl,
        messenger_url: messengerUrl,
        bio,
        services,
        professional_subservices: payloadSubs,
      };

      try {
        const token = await AsyncStorage.getItem('accessToken');
        const resp = await client.put(
          '/api/users/professional/update/',
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        );

        setUser(resp.data.data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          console.error('Error occurred during API request:', err.message);
          console.error('Stack trace:', err.stack);
        } else {
          console.error('An unknown error occurred', err);
        }
      }
    },
    [
      companyName,
      whatsappUrl,
      messengerUrl,
      bio,
      services,
      professionalSubservices,
      setUser,
    ]
  );

  return { save };
}
