import * as ImagePicker from 'expo-image-picker';
import { useCallback, useState } from 'react';

import { uploadMediaField } from '@/api/puts/upload-media-field';

import { type useProfileData } from './use-profile-data';

const BASE_URL = 'https://fastauto.site';
export function useProfileMedia(data: ReturnType<typeof useProfileData>) {
  const { setUser } = data;
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const uploadAndSave = useCallback(
    async (
      field: 'image' | 'logo',
      uri: string,
      setUri: (url: string) => void
    ) => {
      if (!uri || uri.startsWith(BASE_URL)) return;
      setIsUploading(true);
      try {
        const newUrl = await uploadMediaField(field, uri);
        setUri(newUrl);
        setUser((prev) =>
          prev
            ? {
                ...prev,
                ...(field === 'image'
                  ? {
                      user: {
                        ...prev.user,
                        image: newUrl.replace(BASE_URL, ''),
                      },
                    }
                  : { logo: newUrl.replace(BASE_URL, '') }),
              }
            : null
        );
      } catch (err: any) {
        setUploadError(err.message);
      } finally {
        setIsUploading(false);
      }
    },
    [setUser]
  );
  const handleSaveLogo = useCallback(async () => {
    if (!data.logoUri) return;
    await uploadAndSave('logo', data.logoUri, data.setLogoUri);
  }, [data.logoUri, data.setLogoUri, uploadAndSave]);

  const handlePickImage = useCallback(
    async (setUri: (uri: string | null) => void) => {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') return;
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!res.canceled && res.assets.length) setUri(res.assets[0].uri);
    },
    []
  );

  const handleSaveUserImage = useCallback(
    async (uri: string, setUri: (url: string) => void) => {
      if (!uri || uri.startsWith(BASE_URL)) return; // déjà uploadée
      await uploadAndSave('image', uri, setUri);
    },
    [uploadAndSave]
  );

  return {
    isUploading,
    uploadError,
    uploadAndSave,
    handlePickImage,
    handleSaveUserImage,
    handleSaveLogo,
  };
}
