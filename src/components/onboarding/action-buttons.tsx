import React from 'react';
import { Dimensions, Text, TouchableOpacity } from 'react-native';

import { translate } from '@/lib';

const { width } = Dimensions.get('window');

type ActionButtonsProps = {
  onContinueFree: () => void;
};

export const ActionButtons = ({ onContinueFree }: ActionButtonsProps) => (
  <>
    <TouchableOpacity
      className="mb-4 w-full rounded-full bg-yellow-500 py-4"
      style={{ maxWidth: Math.min(400, width * 0.9) }}
      testID="onboarding-professionals-subscribe-button"
    >
      <Text
        className="text-center text-black"
        style={{
          fontSize: 15,
          fontFamily: 'Montserrat',
          fontWeight: '700',
        }}
      >
        {translate('clientSignup.subscribe')}
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      onPress={onContinueFree}
      testID="onboarding-professionals-continue-free-button"
    >
      <Text
        className="text-center text-yellow-500"
        style={{
          fontSize: 15,
          fontFamily: 'Montserrat',
          fontWeight: '700',
        }}
      >
        {translate('clientSignup.continue_free')}
      </Text>
    </TouchableOpacity>
  </>
);
