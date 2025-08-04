import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';

import { useProfessionalProfile } from '@/hooks/use-professional-prams';

export function useAccountSettings() {
  const {
    user,
    logoUri,
    setLogoUri,
    isUploading,
    handlePickImage,
    uploadAndSave,
    refreshUserData,
    handleSignOut,
  } = useProfessionalProfile();

  const [hasNewLogo, setHasNewLogo] = useState(false);

  useFocusEffect(
    useCallback(() => {
      refreshUserData();
    }, [refreshUserData])
  );

  const pickLogo = () => {
    handlePickImage(setLogoUri);
    setHasNewLogo(true);
  };

  const saveLogo = async () => {
    if (!logoUri) return;
    await uploadAndSave('logo', logoUri, setLogoUri);
    await refreshUserData();
    setHasNewLogo(false);
  };

  return {
    user,
    logoUri,
    isUploading,
    hasNewLogo,
    pickLogo,
    saveLogo,
    handleSignOut,
  };
}
