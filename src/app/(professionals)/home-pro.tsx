// import messaging from '@react-native-firebase/messaging';
// import React, { useEffect, useState } from 'react';
// import { Button, Modal, ScrollView, Text, View } from 'react-native';
// import FlashMessage, { showMessage } from 'react-native-flash-message';

// import DashboardScreen from '../home-professionals/home-professioanls';

// interface NotificationDetails {
//   title?: string;
//   body?: string;
// }

// const HomeScreen: React.FC = () => {
//   const [modalVisible, setModalVisible] = useState(false);
//   const [notificationDetails, setNotificationDetails] =
//     useState<NotificationDetails>({});

//   useEffect(() => {
//     const unsubscribe = messaging().onMessage(async (remoteMessage) => {
//       const data = remoteMessage.data || {};

//       // Récupération sécurisée des champs title, body, senderName
//       const senderName =
//         typeof data.senderName === 'string' ? data.senderName : '';
//       const titleRaw = data.title;
//       const bodyRaw = data.body;

//       // Fonction utilitaire pour convertir en string si nécessaire
//       const parseString = (value: unknown): string => {
//         if (typeof value === 'string') return value;
//         if (value != null) return JSON.stringify(value);
//         return '';
//       };

//       const title = parseString(titleRaw) || 'Notification';
//       const body = parseString(bodyRaw);

//       // Mise à jour du state
//       setNotificationDetails({
//         title: senderName ? `${senderName} - ${title}` : title,
//         body,
//       });

//       showMessage({
//         message: senderName ? `${senderName} - ${title}` : title,
//         description: body,
//         type: 'info',
//         icon: 'info',
//         duration: 4000,
//         floating: true,
//         position: 'top',
//         onPress: () => setModalVisible(true),
//       });
//     });

//     return unsubscribe;
//   }, []);

//   return (
//     <>
//       <ScrollView className="flex-1 bg-white">
//         <DashboardScreen />
//       </ScrollView>
//       <FlashMessage position="top" />

//       <Modal visible={modalVisible} animationType="slide" transparent>
//         <View
//           style={{
//             flex: 1,
//             backgroundColor: 'rgba(0,0,0,0.5)',
//             justifyContent: 'center',
//             alignItems: 'center',
//             padding: 20,
//           }}
//         >
//           <View
//             style={{
//               backgroundColor: 'white',
//               borderRadius: 10,
//               padding: 20,
//               width: '100%',
//             }}
//           >
//             <Text
//               style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}
//             >
//               {notificationDetails.title}
//             </Text>
//             <Text style={{ marginBottom: 20 }}>{notificationDetails.body}</Text>
//             <Button title="Fermer" onPress={() => setModalVisible(false)} />
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// };

// export default HomeScreen;
