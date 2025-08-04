import { useProfileMedia } from './use-pofile-media';
import { useProfileActions } from './use-profile-actions';
import { useProfileData } from './use-profile-data';
import { useProfileSave } from './use-profile-save';

export const useProfessionalProfile = () => {
  const data = useProfileData();
  const { save } = useProfileSave(data);
  const media = useProfileMedia(data);
  const actions = useProfileActions(data);

  const refetch = data.refreshUserData; // ou la fonction qui recharge les données

  return { ...data, save, ...media, ...actions, refetch };
};
export { useProfileData };
