/* eslint-disable max-lines-per-function */
import { Redirect, SplashScreen, Tabs } from 'expo-router';
import React, { useCallback, useEffect } from 'react';

import { Settings as SettingsIcon } from '@/components/ui/icons';
import { HomeIcon } from '@/components/ui/icons/home-icon';
import { ProfilSettings } from '@/components/ui/icons/profil-settings';
import { RequestIcon } from '@/components/ui/icons/request-icon';
import { translate, useAuth } from '@/lib';

export default function ProfessionalLayout() {
  const status = useAuth.use.status();
  const hideSplash = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    if (status !== 'idle') {
      setTimeout(() => {
        hideSplash();
      }, 1000);
    }
  }, [hideSplash, status]);

  if (status === 'signOut') {
    return <Redirect href="/login" />;
  }
  return (
    <Tabs
      initialRouteName="home-pro"
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#22262B',
          paddingTop: -8,
          height: 75,
          borderRadius: 40,
          marginHorizontal: 20,
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 55, // ← Ajuste ici pour remonter la barre sur toutes les pages
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
        tabBarIconStyle: {
          height: 30,
          width: 30,
        },
        tabBarActiveTintColor: '#FFCC00', // ← couleur de l'icône sélectionnée
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tabs.Screen
        name="settings"
        options={{
          title: translate('layoutPro.settings'),
          headerShown: false,
          tabBarIcon: ({ color }: { color: string }) => (
            <SettingsIcon color={color} />
          ),
          tabBarButtonTestID: 'settings-tab',
        }}
      />

      <Tabs.Screen
        name="professional-account-settings"
        options={{
          title: translate('layoutPro.profile'),
          headerShown: false,
          tabBarIcon: ({ color }: { color: string }) => (
            <ProfilSettings color={color} />
          ),
          tabBarButtonTestID: 'feed-tab',
        }}
      />

      <Tabs.Screen
        name="home-pro"
        options={{
          title: translate('layoutPro.home'),
          headerShown: false,
          tabBarIcon: ({ color }: { color: string }) => (
            <HomeIcon color={color} />
          ),
          tabBarButtonTestID: 'feed-tab',
        }}
      />
      <Tabs.Screen
        name="hostory-request-professionals"
        options={{
          title: translate('layoutPro.request'),
          headerShown: false,
          tabBarIcon: ({ color }: { color: string }) => (
            <RequestIcon color={color} />
          ),
          tabBarButtonTestID: 'feed-tab',
        }}
      />
      <Tabs.Screen
        name="main-screen"
        options={{
          title: translate('layoutPro.complete'),
          headerShown: false,
          tabBarIcon: ({ color }: { color: string }) => (
            <HomeIcon color={color} />
          ),
          tabBarButtonTestID: 'feed-tab',
        }}
      />
      <Tabs.Screen
        name="first-login"
        options={{
          title: 'first-login',
          headerShown: false,
          tabBarIcon: ({ color }: { color: string }) => (
            <HomeIcon color={color} />
          ),
          tabBarButtonTestID: 'feed-tab',
        }}
      />
    </Tabs>
  );
}
