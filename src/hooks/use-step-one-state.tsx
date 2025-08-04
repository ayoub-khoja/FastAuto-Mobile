import { useEffect, useState } from 'react';

export const useStepOneState = (
  carData: any,
  initialBrandName: string,
  initialModelName: string
) => {
  const [selectedBrandId, setSelectedBrandId] = useState<number | null>(
    carData.brand ?? null
  );
  const [selectedBrandName, setSelectedBrandName] =
    useState<string>(initialBrandName);
  const [selectedModelId, setSelectedModelId] = useState<number | null>(
    carData.model ?? null
  );
  const [selectedModelName, setSelectedModelName] =
    useState<string>(initialModelName);
  const [selectedYear, setSelectedYear] = useState<string>(
    carData.year?.toString() ?? '2024'
  );
  const [kilometrage, setKilometrage] = useState<string>(
    carData.currentMileage?.toString() ?? ''
  );
  const [modelModalVisible, setModelModalVisible] = useState<boolean>(false);
  const [tempModelId, setTempModelId] = useState<number | null>(null);
  const [tempModelName, setTempModelName] = useState<string>('');

  useEffect(() => {
    if (carData) {
      setSelectedBrandId(carData.brand ?? null);
      setSelectedModelId(carData.model ?? null);
      setSelectedYear(carData.year?.toString() ?? '2024');
      setKilometrage(carData.currentMileage?.toString() ?? '');
    }
  }, [carData]);

  return {
    selectedBrandId,
    setSelectedBrandId,
    selectedBrandName,
    setSelectedBrandName,
    selectedModelId,
    setSelectedModelId,
    selectedModelName,
    setSelectedModelName,
    selectedYear,
    setSelectedYear,
    kilometrage,
    setKilometrage,
    modelModalVisible,
    setModelModalVisible,
    tempModelId,
    setTempModelId,
    tempModelName,
    setTempModelName,
  };
};
