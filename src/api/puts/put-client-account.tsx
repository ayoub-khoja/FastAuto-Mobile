import { client } from '../common'; // The configured axios client

interface UpdateClientResponse {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  city?: string;
  municipality?: string;
  image?: string;
}

interface UpdateClientPayload {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  cityId?: number;
  municipalityId?: number;
  imageUri?: string;
}

// Helper function to handle image upload
const handleImageUpload = async (imageUri: string) => {
  const fileName = imageUri.split('/').pop() || 'profile.jpg';
  const formData = new FormData();

  // Determine the correct MIME type for the image
  const fileExtension = fileName.split('.').pop()?.toLowerCase() || 'jpg';
  const mimeType = fileExtension === 'png' ? 'image/png' : 'image/jpeg';

  formData.append('image', {
    uri: imageUri,
    name: fileName,
    type: mimeType,
  } as any);

  const response = await client.put(
    '/api/users/client-user/update/',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );

  return response.data;
};

// Helper function to handle regular field updates (excluding image)
const handleRegularProfileUpdate = async (payload: { [key: string]: any }) => {
  const response = await client.put('/api/users/client-user/update/', payload);
  return response.data;
};

export const updateClientProfile = async (
  fieldsToUpdate: UpdateClientPayload,
  image?: string
): Promise<UpdateClientResponse> => {
  try {
    const payload: { [key: string]: any } = {};

    // Add regular fields to the payload (without image)
    if (fieldsToUpdate.firstName) payload.first_name = fieldsToUpdate.firstName;
    if (fieldsToUpdate.lastName) payload.last_name = fieldsToUpdate.lastName;
    if (fieldsToUpdate.phoneNumber)
      payload.phone_number = fieldsToUpdate.phoneNumber;
    if (fieldsToUpdate.cityId) payload.city_id = fieldsToUpdate.cityId;
    if (fieldsToUpdate.municipalityId)
      payload.municipality_id = fieldsToUpdate.municipalityId;

    const imageUri = fieldsToUpdate.imageUri ?? image;

    if (imageUri) {
      // If image URI is provided, handle the image update separately
      const imageResponse = await handleImageUpload(imageUri);

      if (!imageResponse.success) {
        throw new Error(imageResponse.message || 'Failed to update the image.');
      }

      // Return the updated profile data with the image URL
      return {
        image: imageResponse.data.image,
        firstName: imageResponse.data.first_name,
        lastName: imageResponse.data.last_name,
        phoneNumber: imageResponse.data.phone_number,
        city: imageResponse.data.city?.name,
        municipality: imageResponse.data.municipality?.name,
      };
    } else {
      // If no image URI is provided, handle regular profile update
      const response = await handleRegularProfileUpdate(payload);

      if (!response.success || !response.data?.user) {
        throw new Error(response.message || 'Failed to update the profile.');
      }

      // Return the updated profile data without an image
      const user = response.data.user;
      const municipality = user.municipality ? user.municipality.name : null;

      return {
        firstName: user.first_name,
        lastName: user.last_name,
        phoneNumber: user.phone_number,
        city: user.city,
        municipality,
      };
    }
  } catch (error: any) {
    console.error(
      'Error updating profile:',
      error?.response?.data || error.message
    );
    throw new Error(
      error?.response?.data?.message || error.message || 'Unexpected error.'
    );
  }
};
