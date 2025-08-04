import { useRouter } from 'expo-router';
import React from 'react';
import { TouchableOpacity } from 'react-native';

import { formatImageUrl } from '@/components/image';
import { ServiceIcon } from '@/components/service-icon';
import { Text } from '@/components/ui';
import { useServiceTranslation } from '@/hooks/use-service-translation';
import type { ServiceCardProps } from '@/types/service';

export function ServiceCard({ service, type, cardWidth }: ServiceCardProps) {
  const router = useRouter();
  const { translateServiceName } = useServiceTranslation();

  const handlePress = () => {
    router.push({
      pathname: '/client-request/request-step',
      params: { serviceId: service.id.toString(), type },
    });
  };

  const translatedName = translateServiceName(service.mainServiceName, type);

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={{
        width: cardWidth,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 8,
      }}
      className="mb-4 items-center rounded-xl bg-white p-3"
    >
      <ServiceIcon uri={formatImageUrl(service.icon)} />
      <Text className="mt-2 text-center text-xs font-semibold text-black sm:text-sm">
        {translatedName}
      </Text>
    </TouchableOpacity>
  );
}
