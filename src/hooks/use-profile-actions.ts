import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback } from 'react';

import { deletePresentationVideo } from '@/api/deletes/delete-video';
import { updateProfessionalProfile } from '@/api/puts/update-professionall';

import { type useProfileData } from './use-profile-data';

export function useProfileActions(data: ReturnType<typeof useProfileData>) {
  const { setUser, refreshUserData } = data;

  // Met à jour le numéro de téléphone
  const updatePhoneNumber = useCallback(async (phone: string) => {
    try {
      const updated = await updateProfessionalProfile({ phone_number: phone });
      setUser((prev) =>
        prev
          ? {
              ...prev,
              user: { ...prev.user, phone_number: updated.user.phoneNumber },
            }
          : null
      );
    } catch {}
  }, []);

  // Déconnexion de l'utilisateur
  const handleSignOut = useCallback(async () => {
    await AsyncStorage.multiRemove(['accessToken', 'userId']);
    setUser(null);
  }, []);

  // Mise à jour du nom de l'utilisateur
  const handleUpdateName = useCallback(
    async (firstName: string, lastName: string) => {
      try {
        const updated = await updateProfessionalProfile({
          first_name: firstName,
          last_name: lastName,
        });
        setUser((prev) =>
          prev
            ? {
                ...prev,
                user: {
                  ...prev.user,
                  firstName: updated.user.firstName,
                  lastName: updated.user.lastName,
                },
              }
            : null
        );
      } catch {}
    },
    []
  );

  // Suppression de la vidéo de présentation
  const removeVideo = useCallback(async () => {
    try {
      await deletePresentationVideo(); // Suppression de la vidéo via l'API
      await refreshUserData(); // Recharger les données de l'utilisateur
    } catch {}
  }, [refreshUserData]);

  // Mise à jour du statut de disponibilité
  const updateAvailabilityStatus = useCallback(
    async (
      type:
        | 'is_available_for_normal_requests'
        | 'is_available_for_urgent_requests',
      value: boolean
    ) => {
      try {
        const updated = await updateProfessionalProfile({ [type]: value });
        setUser((prev) => (prev ? { ...prev, [type]: updated[type] } : null));
      } catch {}
    },
    []
  );

  return {
    updatePhoneNumber,
    handleSignOut,
    handleUpdateName,
    removeVideo,
    updateAvailabilityStatus,
  };
}
