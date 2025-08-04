import React from 'react';
import { Text, View } from 'react-native';

interface StepperButtonProps {
  stepNumber: number;
  isActive: boolean;
  isCompleted: boolean;
}

const StepperButton = ({
  stepNumber,
  isActive,
  isCompleted,
}: StepperButtonProps) => {
  let bgColor = 'bg-gray-300'; // default inactive
  let textColor = 'text-black';

  if (isActive) {
    bgColor = 'bg-yellow-400';
  } else if (isCompleted) {
    bgColor = 'bg-[#22262B]';
    textColor = 'text-white';
  }

  return (
    <View
      className={`size-8 items-center justify-center rounded-full ${bgColor}`}
    >
      <Text className={`font-bold ${textColor}`}>{stepNumber}</Text>
    </View>
  );
};

export default StepperButton;
