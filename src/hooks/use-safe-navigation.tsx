import { useRouter } from 'expo-router';
import { useCallback } from 'react';

export function useSafeNavigation() {
  const router = useRouter();

  const safeGoBack = useCallback(
    (fallbackPath?: string) => {
      try {
        if (router.canGoBack && router.canGoBack()) {
          router.back();
        } else {
          if (fallbackPath) {
            router.push(fallbackPath as any);
          } else {
            router.push('/select-role' as any);
          }
        }
      } catch (error) {
        if (fallbackPath) {
          try {
            router.push(fallbackPath as any);
          } catch (fallbackError) {
            try {
              router.push('/select-role' as any);
            } catch (lastResortError) {}
          }
        } else {
          try {
            router.push('/select-role' as any);
          } catch (defaultError) {}
        }
      }
    },
    [router]
  );

  const safePush = useCallback(
    (path: string) => {
      try {
        router.push(path as any);
      } catch (error) {}
    },
    [router]
  );

  const safeReplace = useCallback(
    (path: string) => {
      try {
        router.replace(path as any);
      } catch (error) {}
    },
    [router]
  );

  return {
    safeGoBack,
    safePush,
    safeReplace,
    canGoBack: router.canGoBack?.() || false,
  };
}
