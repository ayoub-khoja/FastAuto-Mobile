import { client } from '../api/common';
interface UpdateProfessionalPayload {
  bio?: string;
  messengerUrl?: string;
  logoUri?: string;
  videoUri?: string;
}

interface UpdateProfessionalResponse {
  bio?: string;
  messenger_url?: string;
  logo?: string;
  presentation_video?: string;
}

const uploadMedia = async (
  uri: string,
  fieldName: string
): Promise<UpdateProfessionalResponse> => {
  const fileName = uri.split('/').pop() || 'file';
  const ext = fileName.split('.').pop()?.toLowerCase();
  const isImage = fieldName === 'logo';

  const mimeType = isImage
    ? ext === 'png'
      ? 'image/png'
      : 'image/jpeg'
    : ext === 'mp4'
      ? 'video/mp4'
      : 'video/*';

  const formData = new FormData();
  formData.append(fieldName, {
    uri,
    name: fileName,
    type: mimeType,
  } as any);

  const res = await client.put('/api/users/professional/update/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return res.data;
};

const updateTextFields = async (payload: {
  bio?: string;
  messenger_url?: string;
}) => {
  const res = await client.put('/api/users/professional/update/', payload);
  return res.data;
};

export const updateProfessionalProfile = async (
  payload: UpdateProfessionalPayload
): Promise<UpdateProfessionalResponse> => {
  try {
    if (payload.bio || payload.messengerUrl) {
      await updateTextFields({
        bio: payload.bio,
        messenger_url: payload.messengerUrl,
      });
    }

    let result: UpdateProfessionalResponse = {};

    if (payload.logoUri && !payload.logoUri.startsWith('http')) {
      const response = await uploadMedia(payload.logoUri, 'logo');
      result.logo = response.logo;
    }

    if (payload.videoUri && !payload.videoUri.startsWith('http')) {
      const response = await uploadMedia(
        payload.videoUri,
        'presentation_video'
      );
      result.presentation_video = response.presentation_video;
    }

    return result;
  } catch (err: any) {
    throw new Error(err?.response?.data?.message || 'Update failed');
  }
};
