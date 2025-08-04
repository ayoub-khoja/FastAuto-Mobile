import { useCallback, useEffect, useState } from 'react';

import { useProfessionalProfile } from '@/hooks/use-professional-prams';
import { translate as t } from '@/lib';

export function useAvailability() {
  const { user, updateAvailabilityStatus, isUploading, refreshUserData } =
    useProfessionalProfile();

  const [normal, setNormal] = useState(false);
  const [urgent, setUrgent] = useState(false);
  const [dialog, setDialog] = useState({ visible: false, title: '', msg: '' });

  /* init ------------------------------------------------------------- */
  useEffect(() => {
    if (user) {
      setNormal(user.isAvailableForNormalRequests ?? false);
      setUrgent(user.isAvailableForUrgentRequests ?? false);
    }
  }, [user]);

  /* update ----------------------------------------------------------- */
  const toggle = useCallback(
    async (
      key:
        | 'is_available_for_normal_requests'
        | 'is_available_for_urgent_requests',
      value: boolean
    ) => {
      try {
        await updateAvailabilityStatus(key, value);
        await refreshUserData();
        setDialog({
          visible: true,
          title: t('availability.success'),
          msg: t('availability.updated'),
        });
        // eslint-disable-next-line no-unused-expressions
        key === 'is_available_for_normal_requests'
          ? setNormal(value)
          : setUrgent(value);
      } catch (e: any) {
        setDialog({
          visible: true,
          title: t('availability.error'),
          msg: e?.message ?? t('availability.errorDefault'),
        });
      }
    },
    [refreshUserData, updateAvailabilityStatus]
  );

  return { normal, urgent, toggle, isUploading, dialog, setDialog };
}
