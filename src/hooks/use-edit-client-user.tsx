import { useEffect, useState } from 'react';

import { getUserData } from '@/api/gets/get-client';
import { type User } from '@/api/gets/get-client'; // Assure-toi d’avoir ce type
import { updateUserData } from '@/api/puts/put-client-user';

export const useEditClientUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [editingFields, setEditingFields] = useState({
    username: '',
    firstName: '',
    lastName: '',
  });

  useEffect(() => {
    (async () => {
      try {
        const data = await getUserData();
        setUser(data);
        setEditingFields({
          username: data.username,
          firstName: data.firstName || '',
          lastName: data.lastName || '',
        });
      } catch (err) {
        console.error('Erreur lors du chargement des données utilisateur', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const save = async () => {
    const hasNewUsername =
      editingFields.username && editingFields.username !== user?.username;
    const hasNewFirstName = editingFields.firstName !== user?.firstName;
    const hasNewLastName = editingFields.lastName !== user?.lastName;
    const hasNewImage = !!imageUri;

    if (!hasNewUsername && !hasNewFirstName && !hasNewLastName && !hasNewImage)
      return;

    const payload: any = {};
    if (hasNewUsername) payload.username = editingFields.username;
    if (hasNewFirstName) payload.firstName = editingFields.firstName;
    if (hasNewLastName) payload.lastName = editingFields.lastName;
    if (hasNewImage) payload.image = imageUri;

    setUpdating(true);
    try {
      const updated = await updateUserData(payload);
      // setUser(updated);
      setImageUri(null); // reset après succès
      return updated;
    } catch (err) {
      console.error('❌ Erreur mise à jour profil', err);
      throw err;
    } finally {
      setUpdating(false);
    }
  };

  return {
    user,
    loading,
    updating,
    editingFields,
    setEditingFields,
    imageUri,
    setImageUri,
    save,
  };
};
