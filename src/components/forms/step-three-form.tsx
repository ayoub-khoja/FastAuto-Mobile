import { router } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SvgUri } from 'react-native-svg';

import { type Career } from '@/api/gets/get-careers';
import StepButtons from '@/components/stepper/step-buttons';
import { useStepper } from '@/components/stepper/use-form-stepper-provider';

import { formatImageUrl } from '../image';
import { getTranslatedValue } from './multilingual-utils';

interface StepThreeFormProps {
  careers: Career[];
  selectedCareer: Career | null;
  onSelectCareer: (career: Career) => void;
  onSubmit: () => void;
}

const StepThreeForm = ({
  careers,
  selectedCareer,
  onSelectCareer,
  onSubmit,
}: StepThreeFormProps) => {
  const { goBack } = useStepper();

  const handleSelectCareer = (career: Career) => {
    if (selectedCareer?.id === career.id) return;
    onSelectCareer(career);
  };

  const handleSubmit = () => {
    onSubmit();
    router.push('/congratulations');
  };

  const getCareerName = (career: Career) => {
    return getTranslatedValue(career.name, 'Carrière');
  };

  return (
    <View className="flex-1 bg-white" testID="step-three-form-screen">
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        className="px-4 pt-14"
      >
        <View className="flex-row flex-wrap justify-between">
          {careers.map((career) => (
            <TouchableOpacity
              key={career.id}
              activeOpacity={0.8}
              className={`mb-5 w-[30%] items-center justify-center rounded-xl border px-2 py-4 ${
                selectedCareer?.id === career.id
                  ? 'border-2 border-yellow-500'
                  : 'border-2 border-gray-200'
              }`}
              onPress={() => handleSelectCareer(career)}
              testID={
                selectedCareer?.id === career.id
                  ? `career-selected-${career.id}`
                  : `career-${career.id}`
              }
            >
              <Text className="mb-1 text-center text-xs font-semibold text-gray-800">
                {getCareerName(career)}
              </Text>

              <SvgUri
                uri={formatImageUrl(
                  career.icon || 'https://via.placeholder.com/40'
                )}
                width={60}
                height={90}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View className="px-4 pb-10">
        <StepButtons onNext={handleSubmit} onBack={goBack} />
      </View>
    </View>
  );
};

StepThreeForm.displayName = 'StepThreeForm';

export default StepThreeForm;
