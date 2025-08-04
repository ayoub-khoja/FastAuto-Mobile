import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import {
  Button,
  FocusAwareStatusBar,
  SafeAreaView,
  Text,
  View,
} from '@/components/ui';
import { translate, useIsFirstTime } from '@/lib';

const { width, height } = Dimensions.get('window');

export default function Onboarding() {
  const [_ignored, _setIsFirstTime] = useIsFirstTime();
  const router = useRouter();

  const moveX = useRef(new Animated.Value(-width)).current;
  const bounceY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(moveX, {
      toValue: 0,
      duration: 2000,
      useNativeDriver: true,
    }).start();
  }, [moveX]);

  return (
    <View className="flex-1 bg-primary" testID="onboarding-container">
      <FocusAwareStatusBar />
      <View className="absolute left-4 top-12 z-20">
        <Pressable
          onPress={() => router.back()}
          className="size-10 items-center justify-center rounded-full bg-yellow-400 shadow-md"
          testID="onboarding-back-button"
        >
          <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
            <Path
              d="M15 18l-6-6 6-6"
              stroke="black"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Pressable>
      </View>

      <View className="mt-20 w-full flex-1 items-center justify-center px-6">
        <View className="mb-4 mt-6 w-full">
          <Text
            className="text-center text-4xl font-bold text-white"
            testID="onboarding-title"
          >
            {translate('clientSignup.welcome')}
          </Text>

          <Text
            className="mt-2 text-center text-xl text-white"
            testID="onboarding-subtitle"
          >
            {translate('clientSignup.find_tow_truck_and_professionals')}
          </Text>
        </View>

        <Animated.Image
          source={require('../../assets/logo-car.png')}
          style={{
            width: width,
            height: height * 0.45,
            marginTop: 20,
            marginLeft: 0,
            alignSelf: 'center',
            resizeMode: 'contain',
            transform: [{ translateX: moveX }, { translateY: bounceY }],
          }}
          testID="onboarding-car-image"
        />
      </View>

      <SafeAreaView className="mt-8 w-full px-6">
        <Button
          label={translate('clientrequest.continue')}
          variant="yellow"
          size="xl"
          className="py-4"
          onPress={() => {
            router.replace(
              '/client-signup/phone-verification/add-phone-number-screen'
            );
          }}
          testID="onboarding-continue-button"
        />
      </SafeAreaView>
    </View>
  );
}
