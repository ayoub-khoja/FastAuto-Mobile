import React from 'react';
import { Dimensions, View } from 'react-native';

import { ServiceCard } from '@/components/service-card';
import { Text } from '@/components/ui';
import { Urgent } from '@/components/ui/icons/urgent';
import { type TxKeyPath } from '@/lib';
import type { Service, ServiceType } from '@/types/service';

type Props = {
  title: string;
  services: Service[];
  type: ServiceType;
};

const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - 48) / 3;

export function ServiceSection({ title, services, type }: Props) {
  const validServices = services.filter(
    (service) => service && typeof service.mainServiceName === 'string'
  );

  return (
    <>
      <View className="mb-4 mt-10 flex-row items-center">
        <Urgent width={20} height={20} />
        <Text
          className="ml-2 text-xl font-bold text-black"
          tx={title as TxKeyPath}
        />
      </View>

      <View className="flex-row flex-wrap justify-between">
        {validServices.map((service, index) => (
          <ServiceCard
            key={`${service.id}-${index}`}
            service={service}
            type={type}
            cardWidth={cardWidth}
          />
        ))}
      </View>
    </>
  );
}
