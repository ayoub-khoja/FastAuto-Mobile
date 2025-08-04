import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { translate } from '@/lib';

import { Return } from '../ui/icons/return';

interface StepButtonsProps {
  onNext?: () => void;
  onBack?: () => void;
  showBackButton?: boolean;
  disabled?: boolean;
}

export default function StepButtons({
  onNext,
  onBack,
  showBackButton = true,
  disabled = false,
}: StepButtonsProps) {
  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  const handleNext = () => {
    if (onNext && !disabled) {
      onNext();
    }
  };

  return (
    <View
      className="mb-2 mt-6 px-4"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        direction: 'ltr',
      }}
    >
      {showBackButton && (
        <TouchableOpacity
          onPress={handleBack}
          className="items-center justify-center rounded-full bg-yellow-500"
          style={{
            width: 56,
            height: 56,
          }}
          testID="step-buttons-back"
        >
          <Return color="#000000" width={20} height={20} />
        </TouchableOpacity>
      )}

      <TouchableOpacity
        onPress={handleNext}
        disabled={disabled}
        className={`flex-1 rounded-2xl py-5 ${
          disabled ? 'bg-gray-300' : 'bg-yellow-500'
        }`}
        style={{
          marginLeft: showBackButton ? 16 : 0,
        }}
        testID="step-buttons-next"
      >
        <View className="items-center">
          <Text
            className={`font-semibold ${
              disabled ? 'text-gray-600' : 'text-black'
            }`}
            style={{
              direction: 'ltr',
              fontFamily: 'Montserrat',
              fontSize: 20,
              fontWeight: '600',
            }}
          >
            {translate('professionnalCreateAccount.next')}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

StepButtons.displayName = 'StepButtons';
