import React from 'react';
import { Dimensions, Text, View } from 'react-native';

import { translate } from '@/lib';

const { width } = Dimensions.get('window');

export const PlanCard = () => (
  <View className="w-full" style={{ maxWidth: Math.min(400, width * 0.9) }}>
    <View className="w-full rounded-t-3xl bg-yellow-500 p-4">
      <Text
        className="text-center font-bold text-black"
        style={{
          fontSize: Math.min(20, Math.max(16, width * 0.045)),
          fontFamily: 'Montserrat',
        }}
      >
        {translate('clientSignup.plan_pro')}
      </Text>
    </View>

    <View className="w-full rounded-b-3xl border-4 border-yellow-500 bg-white p-4">
      <Text
        className="mb-1 font-bold text-black"
        style={{
          fontSize: Math.min(16, Math.max(12, width * 0.035)),
          fontFamily: 'Montserrat',
        }}
      >
        <Text className="text-yellow-500">✓</Text>
        {translate('clientSignup.unlimited_requests')}
      </Text>
      <Text
        className="mb-1 font-bold text-black"
        style={{
          fontSize: Math.min(16, Math.max(12, width * 0.035)),
          fontFamily: 'Montserrat',
        }}
      >
        <Text className="text-yellow-500">✓</Text>
        {translate('clientSignup.intelligent_distribution')}
      </Text>
      <Text
        className="mb-1 font-bold text-black"
        style={{
          fontSize: Math.min(16, Math.max(12, width * 0.035)),
          fontFamily: 'Montserrat',
        }}
      >
        <Text className="text-yellow-500">✓</Text>
        {translate('clientSignup.more_visibility')}
      </Text>
    </View>
  </View>
);
