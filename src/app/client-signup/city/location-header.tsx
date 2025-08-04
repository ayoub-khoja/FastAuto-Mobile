import { useNavigation, useRouter } from 'expo-router';
import React from 'react';
import {
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

import { Return } from '@/components/ui/icons/return';
import { translate } from '@/lib';

export const LocationHeader = () => {
  const router = useRouter();
  const navigation = useNavigation();
  const { width } = useWindowDimensions();

  return (
    <View
      style={{
        position: 'absolute',
        top: Math.max(40, width * 0.12),
        left: 0,
        width: width,
        zIndex: 10,
      }}
    >
      {/* Icône de retour décalée totalement à gauche */}
      <TouchableOpacity
        onPress={() => {
          if (navigation.canGoBack && navigation.canGoBack()) {
            navigation.goBack();
          } else {
            router.replace(
              '/client-signup/phone-verification/add-phone-number-screen'
            );
          }
        }}
        style={{
          position: 'absolute',
          left: 16,
          top: 0,
          zIndex: 10,
        }}
      >
        <Return width={20} height={20} color="#22262B" />
      </TouchableOpacity>

      <View style={{ alignItems: 'center' }}>
        <Text
          style={{
            textAlign: 'center',
            fontSize: Math.min(24, Math.max(18, width * 0.06)),
            fontWeight: 'bold',
            paddingHorizontal: 40,
          }}
        >
          {translate('login.header')}
        </Text>
      </View>
    </View>
  );
};
