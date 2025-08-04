import * as ImagePicker from 'expo-image-picker';

export const pickMediaFromLibrary = async (
  type: 'image' | 'video',
  setUri: (uri: string | null) => void
) => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') return;

  const res = await ImagePicker.launchImageLibraryAsync({
    mediaTypes:
      type === 'image'
        ? ImagePicker.MediaTypeOptions.Images
        : ImagePicker.MediaTypeOptions.Videos,
    allowsEditing: type === 'image',
    aspect: type === 'image' ? [1, 1] : undefined,
    quality: 1,
  });

  if (!res.canceled && res.assets.length) {
    setUri(res.assets[0].uri);
  }
};
