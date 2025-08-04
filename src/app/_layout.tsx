/* eslint-disable max-lines-per-function */
import '../../global.css';

import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React from 'react';
import { StyleSheet } from 'react-native';
import FlashMessage from 'react-native-flash-message';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { APIProvider } from '@/api';
import { I18nProvider } from '@/components/i18n-provider';
import { ToastProvider } from '@/components/toast-provider';
import { hydrateAuth, loadSelectedTheme } from '@/lib';
import { useThemeConfig } from '@/lib/use-theme-config';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(app)',
};

hydrateAuth();
loadSelectedTheme();
// Prevent the splash screen from auto-hiding before asset loading is complete.
// SplashScreen.preventAutoHideAsync();
// Set the animation options. This is optional.
SplashScreen.setOptions({
  duration: 500,
  fade: true,
});

export default function RootLayout() {
  return (
    <Providers>
      <Stack>
        <Stack.Screen name="(app)" options={{ headerShown: false }} />
        <Stack.Screen name="(client)" options={{ headerShown: false }} />
        <Stack.Screen name="(professionals)" options={{ headerShown: false }} />
        <Stack.Screen
          name="client-signup/phone-verification/add-phone-number-screen"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="history-request-professionals/history-request-header-generate"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="history-request-professionals/details-request/details-request"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="congratulations" options={{ headerShown: false }} />
        <Stack.Screen
          name="reset-password/step-one/phone-input"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/change-phone/code-verification"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="home-client/find-all-professionals/filter-selection/filter-selection"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="onboarding-professionals"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-request/interested-professionals/professionals-interested"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-request/interested-professionals/search-professional"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-request/interested-professionals/selected-professionals-nearby"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="home-client/find-all-professionals/find-all-professionals"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="client-request/interested-professionals/all-interested-professionals"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen
          name="reset-password/step-two/code-verification"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="reset-password/step-three/change-password"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/signup-client"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/phone-verification"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/phone-verification/code-verification"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/client-location"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/cities"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/city/selected-city"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/city/choose-city"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/city/select-municipality"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-signup/password/change-password"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/client-account-settings"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/change-phone/change-phone"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/client-account-settings/client-account-settings"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="car/car-select/car-home"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="car/car-select/car/car"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="car/car-select/home-car/update-car"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="professional-account"
          options={{ headerShown: false }}
        />

        <Stack.Screen name="select-role" options={{ headerShown: false }} />
        <Stack.Screen name="select-Car" options={{ headerShown: false }} />
        <Stack.Screen name="stepFour" options={{ headerShown: false }} />
        <Stack.Screen name="SelectCar" options={{ headerShown: false }} />
        <Stack.Screen
          name="client-request/request-step"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-request/interestedProfessionals/allInterestedProfessionals"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-request/interestedProfessionals/searchProfessional"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="car/car-step" options={{ headerShown: false }} />

        <Stack.Screen
          name="client-account-settings/phone-number"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/verify-code-screen"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/password-edit"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/change-password/change-password"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/change-cities/cities"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account-settings/change-cities/municipality-selection-screen"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="all-request" options={{ headerShown: false }} />
        <Stack.Screen
          name="request-client/interestedProfessionals/selectedProfessionalsNearby"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="request-client/interestedProfessionals/media"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-account/phone-input"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="client-reviews/home-reviews"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account/account"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="history-request/request-detail/request-details"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/my-account/my-account"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/phone-edit"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/company-information/company-information"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/service/service"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/availability/availability"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/edit-city"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/career/career-edit"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/location/localisation-screen"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/bio/bioscreen"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/video/video-edit"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/step-one/phone-input"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-account-settings/step-two/code-verification"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="home-client/find-all-professionals"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="professional-notif/request-notif-out"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="home-client/find-all-professionals/filter-selection/google-maps-location"
          options={{ headerShown: false }}
        />
      </Stack>
    </Providers>
  );
}

function Providers({ children }: { children: React.ReactNode }) {
  const theme = useThemeConfig();
  return (
    <GestureHandlerRootView
      style={styles.container}
      className={theme.dark ? 'dark' : undefined}
    >
      <KeyboardProvider>
        <I18nProvider>
          <ThemeProvider value={theme}>
            <APIProvider>
              <BottomSheetModalProvider>
                {children}
                <ToastProvider />
                <FlashMessage position="top" />
              </BottomSheetModalProvider>
            </APIProvider>
          </ThemeProvider>
        </I18nProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
