// import { useEffect, useState } from 'react';

// import { getProfessionalData } from '@/api/gets/get-professinal-params';
// import { translate as t } from '@/lib';

// export interface Step {
//   key: string;
//   title: string;
//   description: string;
//   isComplete: boolean;
// }

// export function useProfileCompletion(refresh: boolean) {
//   const [progress, setProgress] = useState(0);
//   const [steps, setSteps] = useState<Step[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const data = await getProfessionalData();
//         const pc = data.profileCompletion ?? 0;

//         const s = {
//           bio: !!data.bio?.trim(),
//           logo: !!data.logo,
//           // video: !!data.presentationVideo,
//           // messenger: !!data.messengerUrl,
//         };

//         const build = (): Step[] => [
//           {
//             key: 'bioLogo',
//             title: t('profile.bioAndLogo'),
//             isComplete: s.bio && s.logo,
//             description:
//               !s.bio && !s.logo
//                 ? `${t('profile.bioMissing')} & ${t('profile.logoMissing')}`
//                 : !s.bio
//                   ? t('profile.bioMissing')
//                   : !s.logo
//                     ? t('profile.logoMissing')
//                     : t('profile.stepCompleted'),
//           },
//           {
//             key: 'video',
//             title: t('profile.presentationVideo'),
//             isComplete: s.video,
//             description: s.video
//               ? t('profile.stepCompleted')
//               : t('profile.addVideo'),
//           },
//           {
//             key: 'messenger',
//             title: t('profile.messengerLink'),
//             isComplete: s.messenger,
//             description: s.messenger
//               ? t('profile.stepCompleted')
//               : t('profile.addMessenger'),
//           },
//         ];

//         setProgress(pc);
//         setSteps(build());
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [refresh]);

//   return { progress, steps, loading };
// }
