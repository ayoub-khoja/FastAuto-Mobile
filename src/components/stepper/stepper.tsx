import React from 'react';
import { Dimensions, Text, View } from 'react-native';

interface Step {
  id: number;
  title: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

const { width } = Dimensions.get('window');

const Stepper = ({ steps, currentStep }: StepperProps) => {
  return (
    <View className="w-full flex-row items-center justify-between px-4">
      {steps.map((step, index) => {
        const isActive = currentStep === step.id;
        const isCompleted = currentStep > step.id;

        const circleBg = isActive
          ? 'bg-yellow-400'
          : isCompleted
            ? 'bg-[#22262B]'
            : 'bg-gray-300';

        const textColor = isActive || isCompleted ? 'text-white' : 'text-black';

        return (
          <View key={step.id} className="flex-row items-center justify-center">
            <View
              className={`size-[20px] items-center justify-center rounded-full ${circleBg}`}
              style={{ width: width * 0.08, height: width * 0.08 }}
            >
              <Text className={`font-bold ${textColor}`}>{step.id}</Text>
            </View>

            <Text className="ml-2 w-[60px] text-center text-xs">
              {step.title}
            </Text>

            {index < steps.length - 1 && (
              <View className="bg-gray-300 mx-2 h-[2px] w-[30px]" />
            )}
          </View>
        );
      })}
    </View>
  );
};

export default Stepper;
