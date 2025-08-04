import { useRouter } from 'expo-router';
import { useState } from 'react';

import { updateCar } from '@/api/puts/update-car';

export const useUpdateCarState = (data: any, carId: any) => {
  const carData = JSON.parse(data as string);
  const router = useRouter();

  const [selectedBrandId, setSelectedBrandId] = useState<number | null>(
    carData.model?.brand?.id ?? null
  );
  const [selectedModelId, setSelectedModelId] = useState<number | null>(
    carData.model?.id ?? null
  );
  const [selectedYear, setSelectedYear] = useState(
    carData.year?.toString() ?? '2024'
  );
  const [kilometrage, setKilometrage] = useState(
    carData.currentMileage?.toString() ?? ''
  );
  const [selectedBatteryDate, setSelectedBatteryDate] = useState(
    carData.batteryInstallationDate || ''
  );
  const [selectedOilChangeDate, setSelectedOilChangeDate] = useState(
    carData.lastOilChangeDate || ''
  );
  const [selectedMileage, setSelectedMileage] = useState(
    carData.estimatedAnnualMileage || ''
  );
  const [loading, setLoading] = useState(false);

  const [modelModalVisible, setModelModalVisible] = useState(false);
  const [tempBrandName, setTempBrandName] = useState<string>(
    carData.model?.brand?.name || ''
  );
  const [tempBrandId, setTempBrandId] = useState<number>(
    carData.model?.brand?.id || 0
  );
  const [tempModelName, setTempModelName] = useState<string>(
    carData.model?.name || ''
  );

  const handleSetSelectedBrand = (name: string, id: number) => {
    setSelectedBrandId(id);
    setTempBrandName(name);
    setTempBrandId(id);
  };

  const handleSubmit = async () => {
    if (!selectedBrandId || !selectedModelId) return;

    const updatePayload = {
      brand: selectedBrandId,
      model: selectedModelId,
      year: Number(selectedYear),
      currentMileage: Number(kilometrage),
      lastOilChangeDate: selectedOilChangeDate || '',
      batteryInstallationDate: selectedBatteryDate || '',
      estimatedAnnualMileage: selectedMileage || '',
    };

    try {
      setLoading(true);
      const parsedCarId = Array.isArray(carId) ? carId[0] : carId;
      const carIdNumber = parseInt(parsedCarId, 10);
      if (!isNaN(carIdNumber)) {
        await updateCar(carIdNumber, updatePayload);
        router.push('/car');
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    carData,
    selectedBrandId,
    setSelectedBrandId,
    selectedModelId,
    setSelectedModelId,
    selectedYear,
    setSelectedYear,
    kilometrage,
    setKilometrage,
    selectedBatteryDate,
    setSelectedBatteryDate,
    selectedOilChangeDate,
    setSelectedOilChangeDate,
    selectedMileage,
    setSelectedMileage,
    loading,
    handleSubmit,
    modelModalVisible,
    setModelModalVisible,
    tempBrandName,
    tempBrandId,
    tempModelName,
    setTempBrandName,
    setTempBrandId,
    setTempModelName,
    handleSetSelectedBrand,
  };
};
