import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Text, TouchableOpacity, View } from 'react-native';

import { Button } from '@/components/ui';
import { translate } from '@/lib';

const { width, height } = Dimensions.get('window');

export default function ChooseRole() {
  const router = useRouter();
  const fontSize = height > 800 ? 24 : height > 600 ? 22 : 20;

  return (
    <View className="flex-1" style={{ direction: 'ltr' }}>
      <View
        style={{
          position: 'absolute',
          top: 55,
          left: 10,
          direction: 'ltr',
          transform: [{ scaleX: 1 }],
        }}
      >
        <TouchableOpacity
          onPress={() => {
            router.push('/login');
          }}
          style={{
            direction: 'ltr',
            transform: [{ scaleX: 1 }],
          }}
        >
          <Ionicons name="arrow-back" size={32} color="black" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-center justify-center">
        <Image
          source={require('../../assets/select-role.png')}
          style={{
            width: width * 0.65,
            height: width * 0.65,
            marginBottom: 40,
          }}
          resizeMode="contain"
        />
        <Text
          className="mb-10 text-center font-bold text-black"
          style={{
            fontFamily: 'Montserrat',
            fontSize: fontSize,
          }}
        >
          {translate('auth.question')}
        </Text>
      </View>

      <View className="w-full px-4 pb-8">
        <Button
          label={translate('auth.client')}
          variant="yellow"
          size="lg"
          className="mb-3 py-4"
          textClassName="text-black font-bold text-lg"
          style={{
            width: '95%',
            height: 56,
          }}
          onPress={() => router.push('/onboarding')}
          testID="select-role-client-button"
        />
        <Button
          label={translate('auth.professional')}
          size="lg"
          textClassName="text-black font-bold text-lg"
          style={{
            backgroundColor: '#D6D6D6',
            width: '95%',
            height: 56,
          }}
          className="py-4"
          onPress={() => router.replace('/onboarding-professionals')}
          testID="select-role-professional-button"
        />
      </View>
    </View>
  );
}
