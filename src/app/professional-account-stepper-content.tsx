import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

import BlackHeaderLayout from '@/components/layouts/black-header-layout';
import {
  useProfessionalStepper,
  useStepContent,
} from '@/hooks/use-professional-stepper';

interface StepperContentProps {
  control: any;
  watch: any;
  handleSubmit: any;
  careers: any[];
  selectedCareer: any;
  handleCareerSelect: (career: any) => void;
  handleFormSubmit: (data: any) => Promise<void>;
}

export const ProfessionalAccountStepperContent = ({
  control,
  watch,
  handleSubmit,
  careers,
  selectedCareer,
  handleCareerSelect,
  handleFormSubmit,
}: StepperContentProps) => {
  const {
    currentStep,
    stepOneData,
    selectedCity,
    selectedMunicipality,
    handleStepOneSubmit,
    onStepComplete,
    handleLocationSelect,
  } = useProfessionalStepper();

  const StepContent = useStepContent({
    currentStep,
    stepOneData,
    selectedCity,
    selectedMunicipality,
    handleStepOneSubmit,
    onStepComplete,
    handleLocationSelect,
    control,
    watch,
    careers,
    selectedCareer,
    handleCareerSelect,
    handleSubmit,
    handleFormSubmit,
  });

  return (
    <BlackHeaderLayout>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          {StepContent}
        </ScrollView>
      </KeyboardAvoidingView>
    </BlackHeaderLayout>
  );
};

ProfessionalAccountStepperContent.displayName =
  'ProfessionalAccountStepperContent';
