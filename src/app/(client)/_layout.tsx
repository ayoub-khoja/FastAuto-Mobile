/* eslint-disable max-lines-per-function */
import { Redirect, SplashScreen, Tabs } from 'expo-router';
import React, { useCallback, useEffect } from 'react';

import { Settings as SettingsIcon } from '@/components/ui/icons';
import { Car } from '@/components/ui/icons/car';
import { HomeIcon } from '@/components/ui/icons/home-icon';
import { ProfilSettings } from '@/components/ui/icons/profil-settings';
import { RequestIcon } from '@/components/ui/icons/request-icon';
import { translate, useAuth } from '@/lib';

export default function ClientLayout() {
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
      initialRouteName="home-client"
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#22262B',
          paddingTop: -10,
          height: 75, // plus petit pour un look compact
          borderRadius: 40,
          marginHorizontal: 20,
          marginBottom: 55, // ← décale la barre vers le haut sur toutes les pages
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
        tabBarIconStyle: {
          height: 30,
          width: 30,
        },
        tabBarActiveTintColor: '#FFCC00',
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
        name="car"
        options={{
          title: translate('layoutPro.car'),
          headerShown: false,
          tabBarStyle: { display: 'none' }, // ← garde ce tab caché si besoin
          tabBarIcon: ({ color }: { color: string }) => <Car color={color} />,
          tabBarButtonTestID: 'style-tab',
        }}
      />
      <Tabs.Screen
        name="home-client"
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
        name="client-account-settings"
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
        name="request-history"
        options={{
          title: translate('layoutPro.request'),
          headerShown: false,
          tabBarIcon: ({ color }: { color: string }) => (
            <RequestIcon color={color} />
          ),
          tabBarButtonTestID: 'feed-tab',
        }}
      />
    </Tabs>
  );
}
