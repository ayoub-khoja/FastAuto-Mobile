import React, { createContext, useContext, useState } from 'react';

interface StepperContextType {
  currentStep: number;
  goNext: () => void;
  goBack: () => void;
  setStep: (step: number) => void;
  isLastStep: boolean;
  isFirstStep: boolean;
  _isRealProvider?: boolean;
}

const StepperContext = createContext<StepperContextType>({
  currentStep: 1,
  goNext: () => {},
  goBack: () => {},
  setStep: () => {},
  isLastStep: false,
  isFirstStep: true,
  _isRealProvider: false,
});

export const StepperProvider = ({
  children,
  totalSteps,
}: {
  children: React.ReactNode;
  totalSteps: number;
}) => {
  const [currentStep, setCurrentStep] = useState(1);

  const goNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => {
        return prev + 1;
      });
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const setStep = (step: number) => {
    if (step >= 1 && step <= totalSteps) {
      setCurrentStep(step);
    }
  };

  const isLastStep = currentStep === totalSteps;
  const isFirstStep = currentStep === 1;

  const contextValue = {
    currentStep,
    goNext,
    goBack,
    setStep,
    isLastStep,
    isFirstStep,
    _isRealProvider: true,
  };

  return (
    <StepperContext.Provider value={contextValue}>
      {children}
    </StepperContext.Provider>
  );
};

export const useStepper = () => {
  const context = useContext(StepperContext);

  if (!context._isRealProvider) {
    throw new Error('useStepper must be used within a StepperProvider');
  }

  return context;
};

export const useStepperProvider = (
  initialStep: number,
  setStepExternal?: (step: number) => void,
  totalSteps: number = 2
) => {
  const [currentStep, setCurrentStep] = useState(initialStep);

  const goNext = () => {
    const next = Math.min(currentStep + 1, totalSteps);
    setCurrentStep(next);
    setStepExternal?.(next);
  };

  const goBack = () => {
    const prev = Math.max(currentStep - 1, 1);
    setCurrentStep(prev);
    setStepExternal?.(prev);
  };

  const setStep = (step: number) => {
    if (step >= 1 && step <= totalSteps) {
      setCurrentStep(step);
      setStepExternal?.(step);
    }
  };

  const isLastStep = currentStep === totalSteps;
  const isFirstStep = currentStep === 1;

  const Provider = ({ children }: { children: React.ReactNode }) => (
    <StepperContext.Provider
      value={{ currentStep, goNext, goBack, setStep, isLastStep, isFirstStep }}
    >
      {children}
    </StepperContext.Provider>
  );

  return { Provider };
};
