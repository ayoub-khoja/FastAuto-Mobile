import { getApp } from '@react-native-firebase/app';
import messaging, {
  type FirebaseMessagingTypes,
  getMessaging,
} from '@react-native-firebase/messaging';
import { Platform } from 'react-native';

import { registerFCMDevice } from '@/api/common/fcm-create';

import { getItem, setItem } from './storage';

let isNotificationsSetup = false;

const MAX_RETRIES = 5;
const FIREBASE_TOKEN = 'firebase';
const registerTokenWithRetry = async (token: string) => {
  return await registerFCMDevice({
    registrationId: token,
    type: Platform.OS,
  });
};

const setupToken = async (retries = 0) => {
  try {
    const storedToken = await getItem(FIREBASE_TOKEN);
    if (!storedToken) {
      const messaging = getMessaging(getApp());

      const currentToken = await messaging.getToken();
      if (currentToken && currentToken !== storedToken) {
        await registerTokenWithRetry(currentToken);
        setItem(FIREBASE_TOKEN, currentToken);
      }
    }
  } catch (error) {
    if (retries < MAX_RETRIES) {
      await setupToken(retries + 1);
    }
  }
};

const handleMessageReceived = async (
  message: FirebaseMessagingTypes.RemoteMessage
) => {
  console.log(message);
  // if (message?.data?.comment) {
  //   const messageData = JSON.parse(message.data.comment);

  //   PushNotification.createChannel({
  //     channelId: 'DaxmeNotif',
  //     channelName: 'MyNotificationChannel',
  //     playSound: true,
  //     soundName: 'default',
  //     importance: Importance.HIGH,
  //     vibrate: true,
  //   });
  //   PushNotification.localNotification({
  //     id: message.id,
  //     importance: 'high',
  //     largeIcon: '',
  //     smallIcon: 'ic_orangelogo',
  //     title: 'Notification',
  //     message: "bonjour",
  //     channelId: 'DaxmeNotif',
  //   });
  // }
};

const setupNotifications = async () => {
  await setupToken();
  if (isNotificationsSetup) {
    return;
  }

  messaging().onMessage(async (message) => {
    await handleMessageReceived(message);
  });
  isNotificationsSetup = true;
};
export { messaging, setupNotifications };
