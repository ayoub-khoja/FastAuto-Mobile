// import { Ionicons } from '@expo/vector-icons'; // To use the back icon
// import { useRouter } from 'expo-router'; // Assuming useRouter is used for navigation
// import React, { useState } from 'react';
// import {
//   ActivityIndicator,
//   ScrollView,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context'; // Ensuring the SafeAreaView is used

// import RequestAccepted from '@/app/history-request/request-accepted';
// import RequestExemple from '@/app/history-request/request-wait';
// import AcceptedIcon from '@/components/ui/icons/accepted-icon';
// import PendingIcon from '@/components/ui/icons/pending-icon';
// import { translate as t } from '@/lib'; // Assuming the translate function is available

// const RequestPage = () => {
//   const [activeTab, setActiveTab] = useState<'pending' | 'accepted'>('pending');
//   const [loading] = useState(false);
//   const router = useRouter(); // Using the router for navigation

//   return (
//     <SafeAreaView className="flex-1 bg-white">
//       {/* Header */}
//       <View className="flex-row items-center justify-between px-2 pt-4">
//         {/* Back Button */}
//         <TouchableOpacity onPress={() => router.back()} className="p-2">
//           <Ionicons name="arrow-back" size={24} color="black" />
//         </TouchableOpacity>

//         {/* Title */}
//         <Text className="flex-1 text-center text-lg font-bold">
//           {t('historyRequest.myRequests')}
//         </Text>
//       </View>

//       {/* Tabs */}
//       <View className="mx-4 mt-4 flex-row rounded-lg bg-white p-1 shadow-sm">
//         {/* Pending Button */}
//         <TouchableOpacity
//           onPress={() => setActiveTab('pending')}
//           className={`flex-1 flex-row items-center justify-center rounded-lg py-2 ${
//             activeTab === 'pending' ? 'bg-yellow-500' : ''
//           }`}
//         >
//           <PendingIcon />
//           <Text className="ml-2 text-sm font-semibold text-black">
//             {t('historyRequest.pendingRequests')}
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           onPress={() => setActiveTab('accepted')}
//           className={`flex-1 flex-row items-center justify-center rounded-lg py-2 ${
//             activeTab === 'accepted' ? 'bg-yellow-500' : ''
//           }`}
//         >
//           <AcceptedIcon />
//           <Text className="ml-2 text-sm font-semibold text-black">
//             {t('historyRequest.acceptedRequests')}
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Content */}
//       <ScrollView className="mt-4 flex-1 px-4">
//         {loading ? (
//           <ActivityIndicator size="large" color="#000" className="mt-1" />
//         ) : activeTab === 'pending' ? (
//           <RequestExemple />
//         ) : activeTab === 'accepted' ? (
//           <RequestAccepted />
//         ) : (
//           <Text className="mt-1 text-center text-gray-500">
//             {t('historyRequest.noRequests')}
//           </Text>
//         )}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };
// export default RequestPage;
