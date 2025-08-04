import { useEffect, useState } from 'react';

import { GetUrgentService } from '@/api/common/get-urgent-service';
import { GetNormalService } from '@/api/gets/get-normal-service';
import { useProfessionalProfile } from '@/hooks/use-professional-prams';
import type { Service } from '@/types/service';

import { type SubserviceSelection } from './use-service-manager';

export function useServiceManager() {
  const [urgentServices, setUrgentServices] = useState<Service[]>([]);
  const [normalServices, setNormalServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showSousServiceModal, setShowSousServiceModal] = useState(false);

  const {
    services,
    setServices,
    professionalSubservices,
    setProfessionalSubservices,
    save,
  } = useProfessionalProfile();

  useEffect(() => {
    (async () => {
      const [urgent, normal] = await Promise.all([
        GetUrgentService(),
        GetNormalService(),
      ]);
      setUrgentServices(urgent);
      setNormalServices(normal);
    })();
  }, []);

  const handleServiceClick = (service: Service, isUrgent: boolean) => {
    const isSelected = services.includes(service.id);

    // Always show modal when a service is clicked (whether selected or not)
    setSelectedService(service);
    setShowSousServiceModal(true);

    // If the service is urgent, toggle selection logic
    if (!isSelected && !isUrgent) {
      setServices((prev) => [...prev, service.id]);
    } else if (isSelected && !isUrgent) {
      setServices((prev) => prev.filter((id) => id !== service.id));
      setProfessionalSubservices((prev) =>
        prev.filter((sub) => sub.sub_service !== service.id)
      );
    }

    // For urgent services, don't select the service directly, just show the modal
    if (isUrgent) {
      if (isSelected) {
        setServices((prev) => prev.filter((id) => id !== service.id));
        setProfessionalSubservices((prev) =>
          prev.filter((sub) => sub.sub_service !== service.id)
        );
      }
    }
  };

  const handleModalConfirm = (updated: SubserviceSelection[]) => {
    // setProfessionalSubservices(updated);
    setShowSousServiceModal(false);

    if (updated.length > 0 && selectedService) {
      setServices((prev) => [...prev, selectedService.id]); // Add the service
    } else if (selectedService) {
      setServices((prev) => prev.filter((id) => id !== selectedService.id)); // Remove service if no subservices
    }
  };

  const closeModal = () => setShowSousServiceModal(false);

  return {
    urgentServices,
    normalServices,
    selectedService,
    showSousServiceModal,
    services,
    professionalSubservices,
    handleServiceClick,
    handleModalConfirm,
    closeModal,
    save,
    setProfessionalSubservices,
  };
}
