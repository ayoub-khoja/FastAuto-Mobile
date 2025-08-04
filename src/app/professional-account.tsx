import React, { useCallback, useEffect, useMemo, useState } from 'react';

import { type Career, getCareers } from '@/api/gets/get-careers';
import { sendStepOneData } from '@/api/posts/add-professional-account';
import StepperHeader from '@/components/stepper/stepper-header';
import { StepperProvider } from '@/components/stepper/use-form-stepper-provider';
import { useProfessionalAccount } from '@/hooks/use-professionals-account';
import { translate } from '@/lib';

import { ProfessionalAccountStepperContent } from './professional-account-stepper-content';

const ProfessionalAccount = () => {
  const { control, handleSubmit, watch } = useProfessionalAccount();
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [careers, setCareers] = useState<Career[]>([]);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const data = await getCareers();
        setCareers(data || []);
      } catch (error) {
        setCareers([]);
      }
    };

    fetchCareers();
  }, []);

  const handleCareerSelect = useCallback((career: Career) => {
    setSelectedCareer(career);
  }, []);

  const handleFormSubmit = useCallback(
    async (data: any) => {
      if (!selectedCareer) {
        alert('Veuillez sélectionner une carrière');
        return;
      }

      const address = data.selectedCity?.city || 'Ville';

      const formDataToSend = {
        lastName: data.lastName,
        firstName: data.firstName,
        phoneNumber: data.phoneNumber,
        company: data.company,
        careerId: selectedCareer.id,
        phone: data.phoneNumber,
        address: address,
        city: data.selectedCity?.id || null,
        municipality: data.selectedMunicipality
          ? {
              name: data.selectedMunicipality.name,
              latitude: data.selectedMunicipality.latitude,
              longitude: data.selectedMunicipality.longitude,
            }
          : null,
        latitude: data.selectedCity?.latitude || null,
        longitude: data.selectedCity?.longitude || null,
      };

      try {
        await sendStepOneData(formDataToSend);
      } catch (error) {
        alert('Erreur lors de la soumission du formulaire');
      }
    },
    [selectedCareer]
  );

  const stepTitles = useMemo(
    () =>
      [
        translate('professionnalCreateAccount.step1'),
        translate('professionnalCreateAccount.step2'),
        translate('professionnalCreateAccount.stepLocation'),
        translate('professionnalCreateAccount.step3'),
      ].map((step) => (typeof step === 'string' ? step : '')),
    []
  );

  return (
    <StepperProvider totalSteps={4}>
      <StepperHeader title="" steps={stepTitles} />
      <ProfessionalAccountStepperContent
        control={control}
        watch={watch}
        handleSubmit={handleSubmit}
        careers={careers}
        selectedCareer={selectedCareer}
        handleCareerSelect={handleCareerSelect}
        handleFormSubmit={handleFormSubmit}
      />
    </StepperProvider>
  );
};

export default ProfessionalAccount;
