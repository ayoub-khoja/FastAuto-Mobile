import React from 'react';
import { StatusBar, Text, View } from 'react-native';
import * as Progress from 'react-native-progress';

import QuitterLabel from './leave-step';
import { useStepper } from './use-form-stepper-provider';

interface StepperHeaderProps {
  title: string;
  steps: string[];
}

const StepperHeader = ({ title, steps }: StepperHeaderProps) => {
  const { currentStep } = useStepper();
  const progress = currentStep / steps.length;

  return (
    <View className="h-[100px] bg-backgroundDark px-8 pb-3 pt-16">
      <StatusBar barStyle="light-content" />
      {title ? (
        <Text className="mb-2 text-center text-xl font-bold text-white">
          {title}
        </Text>
      ) : null}
      <View className="flex-row items-start justify-between">
        <View>
          <View className="flex-row items-center">
            <View className="size-[35px] items-center justify-center rounded-full bg-yellow-500 ">
              <Text className="text-[16px] font-bold text-blue-50">
                {currentStep}/{steps.length}
              </Text>
            </View>
            <View className="ml-2">
              <Text className="text-[17px] font-semibold text-white">
                {steps[currentStep - 1]}
              </Text>
              <Progress.Bar
                progress={progress}
                width={200}
                height={6}
                color="#FFCC00"
                unfilledColor="#e0e0e0"
                borderRadius={5}
                borderWidth={0}
              />
            </View>
          </View>
        </View>
        <View className="mt-[-8px]">
          <QuitterLabel />
        </View>
      </View>
    </View>
  );
};

export default StepperHeader;
