import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { GetNormalService } from '@/api/common/get-normal-service';
import { GetUrgentService } from '@/api/common/get-urgent-service';
import { type ServiceRequestPayload } from '@/types/service-request.interface';

type Params = {
  formData: Partial<ServiceRequestPayload>;
  updateFormData: (data: Partial<ServiceRequestPayload>) => void;
  goNext: () => void;
};

export const useStepOneService = ({
  formData,
  updateFormData,
  goNext,
}: Params) => {
  const { serviceId, type } = useLocalSearchParams<{
    serviceId?: string;
    type?: 'urgent' | 'normal';
  }>();

  const selectedFromParams = serviceId ? parseInt(serviceId) : null;

  const [subServices, setSubServices] = useState<any[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(
    selectedFromParams ?? formData.service ?? null
  );
  const [selectedSubServices, setSelectedSubServices] = useState<number[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const services =
          type === 'normal'
            ? await GetNormalService()
            : await GetUrgentService();

        if (!selectedFromParams) return;

        const selectedService = services.find(
          (s: any) => s.id === selectedFromParams
        );

        if (selectedService?.subServices?.length) {
          setSubServices(selectedService.subServices);
          setSelectedServiceId(selectedService.id);
        }
      } catch (err) {}
    };

    fetchServices();
  }, [selectedFromParams, type]);

  const handleSelect = (subId: number) => {
    setSelectedSubServices((prevSelected) => {
      if (prevSelected.includes(subId)) {
        return prevSelected.filter((id) => id !== subId);
      } else {
        return [...prevSelected, subId];
      }
    });
  };

  const handleNext = () => {
    if (!selectedServiceId || selectedSubServices.length === 0) {
      return;
    }

    updateFormData({
      service: selectedServiceId,
      subservices: selectedSubServices,
    });

    goNext();
  };

  return {
    subServices,
    selectedSubServices,
    handleSelect,
    handleNext,
  };
};
