import * as ImagePicker from 'expo-image-picker';
import { useCallback, useEffect, useState } from 'react';

import {
  getProfessionalData,
  type Professional,
} from '@/api/gets/get-professinal-params';
import { useProfessionalProfile } from '@/hooks/use-professional-prams';

export function useProfileCardData(refresh: boolean) {
  const [professional, setProfessional] = useState<Professional | null>(null);
  const [loading, setLoading] = useState(true);
  const [pickerVisible, setPickerVisible] = useState(false);

  // Utilise le hook professionnel
  const { setLogoUri, save } = useProfessionalProfile();
  const [isUpdating, setIsUpdating] = useState(false);

  /* ------------------------------------------------------------------ */
  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProfessionalData();
      setProfessional(data);
    } catch (err) {
      console.error('Erreur profil :', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile, refresh]);

  /* ------------------------------------------------------------------ */
  const requestPerms = async () => {
    const c = await ImagePicker.requestCameraPermissionsAsync();
    const m = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return c.granted && m.granted;
  };

  const pickImage = async (fromCamera: boolean) => {
    const ok = await requestPerms();
    if (!ok) return alert("Autorisez l'accès caméra & fichiers.");

    const res = fromCamera
      ? await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.7,
        })
      : await ImagePicker.launchImageLibraryAsync({
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.7,
        });

    if (!res.canceled && res.assets?.length) {
      setIsUpdating(true);
      try {
        setLogoUri(res.assets[0].uri);
        await save();
        await fetchProfile();
        alert('Photo mise à jour.');
      } catch {
        alert('Échec mise à jour photo.');
      } finally {
        setIsUpdating(false);
      }
    }
  };

  return {
    professional,
    loading,
    pickerVisible,
    setPickerVisible,
    pickImage,
    isUpdating,
  };
}
