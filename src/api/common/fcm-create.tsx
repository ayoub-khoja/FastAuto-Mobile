import { client } from '../common'; // Assurez-vous d'avoir configuré client avec les bons headers/API

// Fonction pour enregistrer un dispositif FCM
export const registerFCMDevice = async (deviceData: {
  registrationId: string;

  type: string;
}) => {
  try {
    // Assurer que le `registrationId` est valide
    if (!deviceData.registrationId) {
      console.log('❌ Invalid registrationId:', deviceData.registrationId);
      return null;
    }

    const response = await client.post(
      '/api/messaging/fcm-devices/create/',
      deviceData
    );

    if (response.data && response.data.success) {
      console.log('✅ Device registered successfully');
      return response.data; // Retourner la réponse
    } else {
      console.log('⚠️ Device registration failed', response.data);
      return null;
    }
  } catch (error) {
    console.error('❌ Error in registerFCMDevice:', error);
    return null;
  }
};
