// import { useFocusEffect } from '@react-navigation/native';
// import { router } from 'expo-router';
// import React, { useCallback, useState } from 'react';
// import {
//   Keyboard,
//   KeyboardAvoidingView,
//   Platform,
//   RefreshControl,
//   ScrollView,
//   Text,
//   TouchableOpacity,
//   TouchableWithoutFeedback,
//   View,
// } from 'react-native';

// import { SafeAreaView } from '@/components/ui';
// import { useProfessionalProfile } from '@/hooks/use-professional-prams';
// import { translate as t } from '@/lib';

// import MainScreenPartage from '../professional-profil/main-screen/main-screen-partage-tab';
// import MainScreenProfileTab from '../professional-profil/main-screen/main-screen-profile-tab';
// import MainScreenReviewsTab from '../professional-profil/main-screen/main-screen-reviews-tab';
// import MainScreenServicesTab from '../professional-profil/main-screen/main-screen-services-tab';
// import ProfileCard from '../professional-profil/profil/profile-card';

// const TABS = ['profile', 'services', 'reviews', 'partage'] as const; // Ajout "partage"
// type Tab = (typeof TABS)[number];

// // Function to render content based on selected tab
// function renderMainScreenContent(
//   selectedTab: Tab,
//   user: any,
//   refreshProgress: boolean,
//   handleChange: () => Promise<void>
// ) {
//   switch (selectedTab) {
//     case 'profile':
//       return (
//         <MainScreenProfileTab
//           user={user}
//           refreshProgress={refreshProgress}
//           handleChange={handleChange}
//         />
//       );
//     case 'services':
//       return <MainScreenServicesTab services={user?.services || []} />;
//     case 'reviews':
//       return <MainScreenReviewsTab professionalId={Number(user?.id)} />;
//     case 'partage': // REMPLACEMENT ici pour afficher le QR CODE
//       return (
//         <View style={{ marginTop: 24, alignItems: 'center' }}>
//           <MainScreenPartage />
//         </View>
//       );
//     default:
//       return (
//         <Text className="mt-6 text-center text-gray-500">
//           {t(`professionalaccount.${selectedTab}`)} {t('profile.comingSoon')}
//         </Text>
//       );
//   }
// }

// export default function MainScreen() {
//   const { user, refreshUserData } = useProfessionalProfile();
//   const [selectedTab, setSelectedTab] = useState<Tab>('profile');
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [refreshProfile, setRefreshProfile] = useState(false);
//   const [refreshProgress, setRefreshProgress] = useState(false);

//   const handleChange = useCallback(async () => {
//     await refreshUserData();
//     setRefreshProfile((p) => !p);
//     setRefreshProgress((p) => !p);
//   }, [refreshUserData]);

//   const onRefresh = async () => {
//     setIsRefreshing(true);
//     await handleChange();
//     setIsRefreshing(false);
//   };

//   useFocusEffect(
//     useCallback(() => {
//       refreshUserData();
//     }, [refreshUserData])
//   );

//   if (!user) {
//     return (
//       <SafeAreaView className="flex-1 items-center justify-center bg-white px-6">
//         <Text className="mb-4 text-xl font-bold text-black">
//           {t('auth.requiredTitle')}
//         </Text>
//         <Text className="mb-6 text-center text-sm text-gray-500">
//           {t('auth.requiredMessage')}
//         </Text>
//         <TouchableOpacity
//           onPress={() => router.replace('/login')}
//           className="rounded-xl bg-yellow-500 px-6 py-3"
//         >
//           <Text className="font-semibold text-black">
//             {t('auth.goToLogin')}
//           </Text>
//         </TouchableOpacity>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView className="flex-1 bg-lightGray">
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       >
//         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//           <ScrollView
//             className="flex-1"
//             keyboardShouldPersistTaps="handled"
//             refreshControl={
//               <RefreshControl
//                 refreshing={isRefreshing}
//                 onRefresh={onRefresh}
//                 colors={['#FFCC00']}
//               />
//             }
//           >
//             <ProfileCard refresh={refreshProfile} />

//             <View className="mx-4 mt-4 flex-row justify-around">
//               {TABS.map((tab) => (
//                 <TouchableOpacity
//                   key={tab}
//                   onPress={() => setSelectedTab(tab)}
//                   className="flex-1 items-center pb-2"
//                 >
//                   <Text
//                     className={`text-sm font-medium ${
//                       selectedTab === tab ? 'text-black' : 'text-gray-400'
//                     }`}
//                   >
//                     {t(`professionalAccount.${tab}`)}
//                   </Text>
//                   {selectedTab === tab && (
//                     <View className="mt-2 h-1 w-full rounded-full bg-yellow-500" />
//                   )}
//                 </TouchableOpacity>
//               ))}
//             </View>

//             {renderMainScreenContent(
//               selectedTab,
//               user,
//               refreshProgress,
//               handleChange
//             )}
//           </ScrollView>
//         </TouchableWithoutFeedback>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }
