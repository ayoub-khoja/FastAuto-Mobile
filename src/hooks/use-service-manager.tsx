import { useState } from 'react';

import { GetUrgentService } from '@/api/common/get-urgent-service';
import { GetNormalService } from '@/api/gets/get-normal-service';
import {
  getProfessionalData,
  type Service,
} from '@/api/gets/get-professinal-params';
import { updateProfessionalProfile } from '@/api/puts/update-professionall';

export interface SubserviceSelection {
  service: number;
  name: string;
}

interface ProfessionalSubservice {
  id: number;
  service: number;
  name: string;
}
export const useServiceManager = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedSubservices, setSelectedSubservices] = useState<
    SubserviceSelection[]
  >([]);
  const [loading, setLoading] = useState(false);

  // Ouvre la modalité de sous-service
  const openServiceModal = async (service: Service) => {
    setLoading(true);
    try {
      const fullList: Service[] = service.isUrgent
        ? await GetUrgentService()
        : await GetNormalService();

      const fullService = fullList.find((s: Service) => s.id === service.id);
      if (!fullService) throw new Error('Service non trouvé');

      const profile = await getProfessionalData();
      const selected: ProfessionalSubservice[] =
        profile.professionalSubservices || [];

      // Initialiser les sous-services sélectionnés à partir du profil
      const initialSubservices: SubserviceSelection[] = selected
        .filter((s: ProfessionalSubservice) => s.service === fullService.id)
        .map((s: ProfessionalSubservice) => ({
          service: s.service,
          name: s.name || 'Sans nom',
        }));

      setSelectedService({ ...service, subServices: fullService.subServices });
      setSelectedSubservices(initialSubservices);
      setModalVisible(true);
    } catch (err) {
      console.error('Erreur lors du chargement des sous-services:', err);
    } finally {
      setLoading(false);
    }
  };

  // Confirmer la sélection des sous-services
  const confirmSubservices = async (updated: SubserviceSelection[]) => {
    try {
      await updateProfessionalProfile({
        professional_subservices: updated.map((s: SubserviceSelection) => ({
          service: s.service,
          name: s.name,
        })),
      });
    } catch (err) {
      console.error('Erreur lors de la sauvegarde des sous-services:', err);
    } finally {
      closeServiceModal();
    }
  };

  // Fermer la modalité
  const closeServiceModal = () => {
    setModalVisible(false);
    setSelectedService(null);
    setSelectedSubservices([]);
  };

  return {
    modalVisible,
    selectedService,
    selectedSubservices,
    setSelectedSubservices,
    openServiceModal,
    confirmSubservices,
    closeServiceModal,
    loading,
  };
};
