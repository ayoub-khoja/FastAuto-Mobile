import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import type { Service } from '@/api/gets/get-professinal-params';
import { type SubserviceSelection } from '@/types/shared';
export const useEditServiceModal = (
  professionalSubservices: SubserviceSelection[],
  setProfessionalSubservices: (subs: SubserviceSelection[]) => void,
  save: () => Promise<void>
) => {
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [tempSubservices, setTempSubservices] = useState<SubserviceSelection[]>(
    []
  );

  const handleEditService = useCallback(
    (service: Service) => {
      // Initialiser avec les sous-services actuels pour ce service
      const selectedForService = professionalSubservices.filter((sub) =>
        service.subServices.some((s) => s.id === sub.sub_service)
      );
      setEditingService(service);
      setTempSubservices(selectedForService); // Réinitialiser les sous-services temporaires
    },
    [professionalSubservices]
  );

  const handleConfirmEdit = useCallback(
    async (updatedSubservices: SubserviceSelection[]) => {
      if (!editingService) return;

      // Filtrer les sous-services qui sont déjà présents avant d'ajouter les nouveaux
      const filtered = professionalSubservices.filter(
        (sub) =>
          !editingService.subServices.some((s) => s.id === sub.sub_service)
      );

      // Ajouter uniquement les sous-services qui ne sont pas déjà dans la liste
      const updated = [
        ...filtered,
        ...updatedSubservices.filter((newSub) => {
          return !filtered.some(
            (existingSub) => existingSub.sub_service === newSub.sub_service
          );
        }),
      ];

      setProfessionalSubservices(updated); // Mettre à jour l'état des sous-services

      try {
        await save(); // Sauvegarder les sous-services modifiés dans le backend
        Alert.alert('Succès', 'Sous-services mis à jour avec succès.');
      } catch (error) {
        Alert.alert('Erreur', 'Impossible de sauvegarder les sous-services.');
      }

      // Réinitialiser l'état après la mise à jour
      setEditingService(null);
      setTempSubservices([]);
    },
    [editingService, professionalSubservices, save, setProfessionalSubservices]
  );

  const closeModal = () => {
    setEditingService(null);
    setTempSubservices([]);
  };

  return {
    editingService,
    tempSubservices,
    setTempSubservices,
    handleEditService,
    handleConfirmEdit,
    closeModal,
  };
};
