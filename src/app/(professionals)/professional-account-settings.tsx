// import { useRouter } from 'expo-router';
// import React from 'react';
// import type { ImageSourcePropType } from 'react-native';
// import { ScrollView } from 'react-native';

// import { SafeAreaView } from '@/components/ui';
// import { useAccountSettings } from '@/hooks/use-account-settings';

// import AccountSettingsHeader from '../professional-account-settings/settings/account-settings-header';
// import AccountSettingsMenu from '../professional-account-settings/settings/account-settings-menu';
// import LoginPrompt from '../professional-account-settings/settings/login-prompt';
// import LogoutItem from '../professional-account-settings/settings/logout-item';
// import ProfileImageBlock from '../professional-account-settings/settings/profile-image-block';

// export default function AccountSettings() {
//   const router = useRouter();
//   const {
//     user,
//     logoUri,
//     isUploading,
//     hasNewLogo,
//     pickLogo,
//     saveLogo,
//     handleSignOut,
//   } = useAccountSettings();

//   if (!user) {
//     return <LoginPrompt onLogin={() => router.replace('/login')} />;
//   }
//   const HOST = 'https://fastauto.site/';
//   const PLACEHOLDER = require('@/../assets/profil-icon.png');
//   const imgSrc: ImageSourcePropType = !logoUri
//     ? PLACEHOLDER
//     : logoUri.startsWith('file:') || logoUri.startsWith('http')
//       ? { uri: logoUri }
//       : { uri: `${HOST}${logoUri}` };

//   return (
//     <SafeAreaView className="flex-1 bg-white">
//       <ScrollView className="flex-1 px-4 pt-5">
//         <AccountSettingsHeader onBack={() => router.back()} />

//         <ProfileImageBlock
//           uri={imgSrc}
//           isUploading={isUploading}
//           hasNewLogo={hasNewLogo}
//           onPick={pickLogo}
//           onSave={saveLogo}
//         />

//         <AccountSettingsMenu />

//         <LogoutItem
//           onPress={async () => {
//             await handleSignOut();
//             router.replace('/auth/login');
//           }}
//         />
//       </ScrollView>
//     </SafeAreaView>
//   );
// }
