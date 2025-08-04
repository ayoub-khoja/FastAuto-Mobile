import { useState } from 'react';

import { updateProfessionalProfile } from '@/api/puts/update-professionall';

export const useProfessionalProfile = () => {
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);

  const updateCareer = async (careerId: number) => {
    setIsUploading(true);
    try {
      // Utiliser "career" au lieu de "career_id"
      const updatedUser = await updateProfessionalProfile({
        career: careerId,
      });

      setUser((prev: any) => ({
        ...prev,
        career: updatedUser.career,
      }));
    } catch (err: any) {
      setUploadError('Erreur lors de la mise à jour de la carrière');
      console.error('Erreur mise à jour carrière:', err);
    } finally {
      setIsUploading(false);
    }
  };
  return {
    user,
    updateCareer,
    isUploading,
    uploadError,
  };
};
