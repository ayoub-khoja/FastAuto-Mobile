import { useNavigation, useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Text, View } from 'react-native';

import { ActionButtons } from '@/components/onboarding/action-buttons';
import { BackButton } from '@/components/onboarding/back-button';
import { PlanCard } from '@/components/onboarding/plan-card';
import { FocusAwareStatusBar, SafeAreaView } from '@/components/ui';
import { translate } from '@/lib';

const { width, height } = Dimensions.get('window');

function useAnimatedCar() {
  const moveX = useRef(new Animated.Value(-width)).current;
  const bounceY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(moveX, {
      toValue: 0,
      duration: 2000,
      useNativeDriver: true,
    }).start(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceY, {
            toValue: -10,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(bounceY, {
            toValue: 0,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, [moveX, bounceY]);

  return { moveX, bounceY };
}

const ProSubscription = () => {
  const router = useRouter();
  const navigation = useNavigation();
  const { moveX, bounceY } = useAnimatedCar();

  const handleBackPress = () => {
    if (navigation.canGoBack && navigation.canGoBack()) {
      router.back();
    } else {
      router.replace('/select-role');
    }
  };

  return (
    <View
      className="flex-1 bg-primary"
      testID="onboarding-professionals-screen"
    >
      <FocusAwareStatusBar />
      <BackButton onPress={handleBackPress} />

      <SafeAreaView className="flex-1 items-center justify-start px-4">
        <Animated.Image
          source={require('../../assets/logo-car.png')}
          style={{
            width: width * 0.95,
            height: height * 0.35,
            marginTop: 20,
            marginLeft: 0,
            alignSelf: 'center',
            resizeMode: 'contain',
            transform: [{ translateX: moveX }, { translateY: bounceY }],
          }}
        />

        <View
          className="w-full flex-1 items-center justify-center"
          style={{ paddingHorizontal: Math.max(16, width * 0.04) }}
        >
          <Text
            className="-mt-8 mb-2 text-center font-bold text-white"
            style={{
              fontSize: Math.min(32, Math.max(20, width * 0.06)),
              lineHeight: Math.min(40, Math.max(24, width * 0.08)),
              fontFamily: 'Montserrat',
            }}
          >
            {translate('clientSignup.go_pro')}
          </Text>

          <Text
            className="mb-4 text-center text-white"
            style={{
              fontSize: Math.min(18, Math.max(14, width * 0.04)),
              paddingHorizontal: Math.max(16, width * 0.04),
              fontFamily: 'Montserrat',
            }}
          >
            {translate('clientSignup.sub_title')}
          </Text>

          <PlanCard />

          <Text
            className="mt-2 font-bold text-white"
            style={{
              fontSize: Math.min(20, Math.max(16, width * 0.045)),
              fontFamily: 'Montserrat',
            }}
          >
            {translate('clientSignup.starting_from')}
          </Text>

          <View
            className="mb-2 mt-1 bg-yellow-500"
            style={{
              height: 4,
              width: Math.min(200, width * 0.5),
            }}
          />

          <Text
            className="mb-2 font-extrabold text-white"
            style={{
              fontSize: Math.min(36, Math.max(24, width * 0.08)),
              fontFamily: 'Montserrat',
            }}
          >
            14.99 TND
          </Text>

          <ActionButtons
            onContinueFree={() => router.replace('/professional-account')}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ProSubscription;
