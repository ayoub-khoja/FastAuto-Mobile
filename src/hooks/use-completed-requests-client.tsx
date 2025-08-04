import { useEffect, useState } from 'react';

import { deleteRequestById } from '@/api/deletes/delete-request-by-id';
import { getCompletedRequests } from '@/api/gets/get-completed-requests-client';
import { type CompletedRequest } from '@/types/completed-request';

/**
 * Hook pour gérer les demandes terminées du client.
 *
 * @returns { data, loading, error, dialogVisible, currentRequest, setDialogVisible, handleDeleteRequest, handleConfirmDelete }
 */
export const useCompletedRequests = () => {
  const [data, setData] = useState<CompletedRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingDelete, setLoadingDelete] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [dialogVisible, setDialogVisible] = useState<boolean>(false);
  const [currentRequest, setCurrentRequest] = useState<CompletedRequest | null>(
    null
  );

  // Fonction pour récupérer les demandes terminées
  const fetchRequests = async () => {
    try {
      setLoading(true);
      const requests = await getCompletedRequests();
      setData(requests);
    } catch (err: any) {
      setError(err?.message || 'Échec du chargement des demandes');
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour ouvrir le dialogue de suppression
  const handleDeleteRequest = (item: CompletedRequest) => {
    setCurrentRequest(item); // Définit la requête sélectionnée
    setDialogVisible(true); // Affiche le dialogue
  };

  // Fonction pour confirmer la suppression
  const handleConfirmDelete = async () => {
    if (!currentRequest) return; // Vérifie qu'une requête est sélectionnée
    try {
      setLoadingDelete(true); // Active l'état de chargement
      await deleteRequestById(currentRequest.id.toString());
      console.log(
        `✅ Request with ID ${currentRequest.id} deleted successfully.`
      );
      setDialogVisible(false); // Ferme le dialogue
      fetchRequests(); // Recharge la liste des requêtes après suppression
    } catch (err) {
      console.error('❌ Error deleting request:', err);
      alert('Impossible de supprimer la demande.');
    } finally {
      setLoadingDelete(false); // Désactive l'état de chargement
    }
  };

  // Fonction pour annuler la suppression
  const handleCancelDelete = () => {
    setDialogVisible(false); // Ferme le dialogue de suppression
    setCurrentRequest(null); // Réinitialise la requête sélectionnée
  };

  // Charge les demandes terminées au montage du composant
  useEffect(() => {
    fetchRequests();
  }, []);

  return {
    data,
    loading,
    loadingDelete,
    error,
    dialogVisible,
    currentRequest,
    setDialogVisible,
    handleDeleteRequest,
    handleConfirmDelete,
    handleCancelDelete,
  };
};
