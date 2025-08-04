import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import i18n from '@/lib/i18n';

interface I18nProviderProps {
  children: React.ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [isI18nReady, setIsI18nReady] = useState(i18n.isInitialized);

  useEffect(() => {
    if (i18n.isInitialized) {
      setIsI18nReady(true);
      return;
    }

    const checkI18nReady = () => {
      if (i18n.isInitialized) {
        setIsI18nReady(true);
      } else {
        setTimeout(checkI18nReady, 50);
      }
    };

    checkI18nReady();
  }, []);

  if (!isI18nReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  return <>{children}</>;
}
