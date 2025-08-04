import { useRouter } from 'expo-router';
import { useState } from 'react';

export const useUserInfoHandlers = (userData: any, signOut: () => void) => {
  const router = useRouter();
  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);

  const openLogoutDialog = () => setLogoutDialogVisible(true);
  const cancelLogout = () => setLogoutDialogVisible(false);

  const confirmLogout = () => {
    setLogoutDialogVisible(false);
    signOut();
    router.push('/login');
  };

  const navigateToPhonePage = () => {
    router.push(
      `/client-account-settings/change-phone/change-phone?phoneNumber=${userData.phoneNumber}`
    );
  };

  const navigateToLocationPage = () => {
    router.push('/client-account-settings/change-cities/cities');
  };

  const navigateToPasswordPage = () => {
    router.push('/client-account-settings/change-password/change-password');
  };

  return {
    openLogoutDialog,
    cancelLogout,
    confirmLogout,
    logoutDialogVisible,
    navigateToPhonePage,
    navigateToLocationPage,
    navigateToPasswordPage,
  };
};
