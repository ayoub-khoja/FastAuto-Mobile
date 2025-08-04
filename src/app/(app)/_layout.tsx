import { Redirect } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

import { useAuth } from '@/lib';

export default function RootLayout() {
  const status = useAuth.use.status();
  const user = useAuth.use.user();

  if (status === 'signOut') {
    return <Redirect href="/login" />;
  }

  if (!user) {
    return <Text>Chargement... (user non chargé)</Text>;
  }
  if (user.userType === 'Client') {
    return <Redirect href="/(client)/home-client" />;
  }

  if (user.userType === 'Professional') {
    return <Redirect href="/(professionals)/home-pro" />;
  }
}
