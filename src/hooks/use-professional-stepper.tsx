import { useMemo, useState } from 'react';

import StepLocationForm from '@/components/forms/step-location-form';
import StepOneForm from '@/components/forms/step-one-form';
import StepThreeForm from '@/components/forms/step-three-form';
import StepTwoForm from '@/components/forms/step-two-form';
import { useStepper } from '@/components/stepper/use-form-stepper-provider';
import type { City, Municipality } from '@/types/location';

export function useProfessionalStepper() {
  const { goNext, currentStep } = useStepper();

  const [stepOneData, setStepOneData] = useState<any>(null);

  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedMunicipality, setSelectedMunicipality] =
    useState<Municipality | null>(null);

  const handleStepOneSubmit = (data: any) => {
    setStepOneData(data);
    if (typeof goNext === 'function') {
      goNext();
    }
  };

  const onStepComplete = () => {
    goNext();
  };

  const handleLocationSelect = (
    city: City,
    municipality: Municipality | null
  ) => {
    setSelectedCity(city);
    setSelectedMunicipality(municipality);
  };

  return {
    currentStep,
    stepOneData,
    selectedCity,
    selectedMunicipality,
    handleStepOneSubmit,
    onStepComplete,
    handleLocationSelect,
  };
}

export function useStepContent({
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
}: {
  currentStep: number;
  stepOneData: any;
  selectedCity: City | null;
  selectedMunicipality: Municipality | null;
  handleStepOneSubmit: (data: any) => void;
  onStepComplete: () => void;
  handleLocationSelect: (city: City, municipality: Municipality | null) => void;
  control: any;
  watch: any;
  careers: any[];
  selectedCareer: any;
  handleCareerSelect: (career: any) => void;
  handleSubmit: any;
  handleFormSubmit: (data: any) => Promise<void>;
}) {
  return useMemo(() => {
    if (currentStep === 1) {
      return (
        <StepOneForm onSubmit={handleStepOneSubmit} initialData={stepOneData} />
      );
    }
    if (currentStep === 2) {
      return (
        <StepTwoForm
          control={control}
          phoneNumber={stepOneData?.phoneNumber || watch('phoneNumber')}
          onStepComplete={onStepComplete}
        />
      );
    }
    if (currentStep === 3) {
      return (
        <StepLocationForm
          onLocationSelect={handleLocationSelect}
          selectedCity={selectedCity}
          selectedMunicipality={selectedMunicipality}
        />
      );
    }
    if (currentStep === 4) {
      return (
        <StepThreeForm
          careers={careers}
          selectedCareer={selectedCareer}
          onSelectCareer={handleCareerSelect}
          onSubmit={handleSubmit((formData: any) => {
            const finalData = {
              ...stepOneData,
              ...formData,
              selectedCity,
              selectedMunicipality,
            };

            handleFormSubmit(finalData);
          })}
        />
      );
    }
    return null;
  }, [
    currentStep,
    stepOneData,
    control,
    watch,
    selectedCity,
    selectedMunicipality,
    careers,
    selectedCareer,
    handleCareerSelect,
    handleSubmit,
    handleFormSubmit,
    handleStepOneSubmit,
    onStepComplete,
    handleLocationSelect,
  ]);
}
