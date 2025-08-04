import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { deleteRequestById } from '@/api/deletes/delete-request-by-id';
import { getInProgressRequests } from '@/api/gets/get-in-progress-requests-client';
import { type CompletedRequest } from '@/types/completed-request';

const useRequests = () => {
  const [requests, setRequests] = useState<CompletedRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingDelete, setLoadingDelete] = useState<boolean>(false);
  const [dialogVisible, setDialogVisible] = useState<boolean>(false);
  const [currentRequestId, setCurrentRequestId] = useState<number | null>(null);
  const router = useRouter();

  const fetchRequests = async () => {
    try {
      const data = await getInProgressRequests();
      setRequests(data);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRequest = (id: number) => {
    setCurrentRequestId(id);
    setDialogVisible(true);
  };

  const handleConfirmDelete = async () => {
    if (currentRequestId === null) return;
    try {
      setLoadingDelete(true);
      await deleteRequestById(currentRequestId.toString());
      setLoadingDelete(false);
      setDialogVisible(false);
      fetchRequests();
    } catch (error) {
      setLoadingDelete(false);

      alert('Impossible de supprimer la demande.');
    }
  };

  const handleViewDetails = (id: number) => {
    router.push({
      pathname: '/history-request/request-detail/request-details',
      params: {
        requestId: id,
      },
    });
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return {
    requests,
    loading,
    loadingDelete,
    dialogVisible,
    currentRequestId,
    setDialogVisible,
    handleDeleteRequest,
    handleConfirmDelete,
    handleViewDetails,
  };
};

export default useRequests;
